#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { scoreTaskResult } from './score.mjs';
import { TASKS } from './tasks.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL_MD = readFileSync(join(ROOT, 'skills/mr-clean/SKILL.md'), 'utf8');
const REVIEW_CHECKLIST_MD = readFileSync(join(ROOT, 'skills/mr-clean/references/review-checklist.md'), 'utf8');
const PONYTAIL_MD = readFileSync(join(ROOT, 'benchmarks/arms/ponytail.md'), 'utf8');
const MR_CLEAN_OVERLAY_MD = readFileSync(join(ROOT, 'benchmarks/arms/mr-clean-overlay.md'), 'utf8');

function parseArgs(argv) {
  const opts = {
    runner: 'codex',
    arms: ['baseline', 'ponytail', 'mr-clean', 'mr-clean+ponytail', 'mr-clean-overlay+ponytail'],
    tasks: 'all',
    model: null,
    reasoning: 'low',
    out: join(ROOT, 'benchmarks/results/latest.json'),
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--runner') opts.runner = argv[++i];
    else if (arg === '--arms') opts.arms = argv[++i].split(',').map((s) => s.trim());
    else if (arg === '--tasks') opts.tasks = argv[++i];
    else if (arg === '--model') opts.model = argv[++i];
    else if (arg === '--reasoning') opts.reasoning = argv[++i];
    else if (arg === '--out') opts.out = resolve(argv[++i]);
  }
  return opts;
}

function stripFrontmatter(md) {
  return md.replace(/^---\n[\s\S]*?\n---\n+/, '').trim();
}

function buildArmInstructions(arm, task) {
  if (arm === 'baseline') return null;
  if (arm === 'ponytail') return PONYTAIL_MD.trim();
  const reviewRef = task?.kind === 'review' ? `\n\n---\n\n${REVIEW_CHECKLIST_MD.trim()}` : '';
  if (arm === 'mr-clean-overlay+ponytail') {
    return `${PONYTAIL_MD.trim()}\n\n---\n\n${MR_CLEAN_OVERLAY_MD.trim()}${reviewRef}`;
  }
  const mrClean = `${stripFrontmatter(SKILL_MD)}${reviewRef}`;
  if (arm === 'mr-clean') return mrClean;
  if (arm === 'mr-clean+ponytail') {
    return `${PONYTAIL_MD.trim()}\n\n---\n\n${mrClean}`;
  }
  throw new Error(`Unknown arm: ${arm}`);
}

function parseCodexJsonl(stdout) {
  let finalText = '';
  let inputTokens = 0;
  let outputTokens = 0;
  let model = null;

  for (const line of stdout.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed.startsWith('{')) continue;
    try {
      const ev = JSON.parse(trimmed);
      if (ev.model && !model) model = ev.model;
      if (ev.type === 'item.completed' && ev.item?.type === 'agent_message' && typeof ev.item.text === 'string') {
        finalText = ev.item.text;
      } else if (ev.type === 'message' && ev.role === 'assistant' && typeof ev.content === 'string') {
        finalText = ev.content;
      }
      if (ev.type === 'turn.completed' && ev.usage) {
        inputTokens += ev.usage.input_tokens ?? 0;
        outputTokens += ev.usage.output_tokens ?? 0;
      }
    } catch {
      // Ignore non-JSONL lines
    }
  }
  return { finalText, inputTokens, outputTokens, model };
}

function runCodex(prompt, arm, opts, task) {
  const codexHome = mkdtempSync(join(tmpdir(), `mr-clean-codex-${arm}-`));
  const workDir = mkdtempSync(join(tmpdir(), `mr-clean-work-${arm}-`));
  try {
    const realCodexDir = join(homedir(), '.codex');
    const authSrc = join(realCodexDir, 'auth.json');
    if (existsSync(authSrc)) symlinkSync(authSrc, join(codexHome, 'auth.json'));
    const instructions = buildArmInstructions(arm, task);
    if (instructions) {
      writeFileSync(join(codexHome, 'AGENTS.md'), instructions, 'utf8');
    }

    const args = [
      'exec',
      '--ephemeral',
      '--ignore-user-config',
      '--ignore-rules',
      '--skip-git-repo-check',
      '--sandbox', 'read-only',
      '--json',
      '-C', workDir,
      '-c', `model_reasoning_effort="${opts.reasoning}"`,
    ];
    if (opts.model) args.push('-m', opts.model);
    args.push(prompt);

    const started = Date.now();
    const stdout = execFileSync('codex', args, {
      env: { ...process.env, CODEX_HOME: codexHome },
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 120000,
      maxBuffer: 10 * 1024 * 1024,
      encoding: 'utf8',
    });
    const durationMs = Date.now() - started;
    const parsed = parseCodexJsonl(stdout);
    return { ...parsed, durationMs };
  } finally {
    rmSync(codexHome, { recursive: true, force: true });
    rmSync(workDir, { recursive: true, force: true });
  }
}

function runAgy(prompt, arm, opts, task) {
  const instructions = buildArmInstructions(arm, task);
  const tmpHome = mkdtempSync(join(tmpdir(), `mr-clean-agy-home-${arm}-`));
  const workDir = mkdtempSync(join(tmpdir(), `mr-clean-agy-work-${arm}-`));
  try {
    const geminiDir = join(tmpHome, '.gemini');
    const configDir = join(geminiDir, 'config');
    mkdirSync(configDir, { recursive: true });

    const realGeminiDir = join(homedir(), '.gemini');
    for (const sub of ['antigravity', 'antigravity-cli']) {
      const src = join(realGeminiDir, sub);
      if (existsSync(src)) symlinkSync(src, join(geminiDir, sub));
    }
    const cfgSrc = join(realGeminiDir, 'config', 'config.json');
    if (existsSync(cfgSrc)) symlinkSync(cfgSrc, join(configDir, 'config.json'));

    if (instructions) {
      writeFileSync(join(configDir, 'AGENTS.md'), instructions, 'utf8');
    }

    const args = [
      '--output-format', 'json',
      '--disable-slash-commands',
      '--print-timeout', '120s',
      '--effort', opts.reasoning,
    ];
    if (opts.model) args.push('--model', opts.model);
    args.push('-p', prompt);

    const started = Date.now();
    const stdout = execFileSync('agy', args, {
      cwd: workDir,
      env: { ...process.env, HOME: tmpHome },
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 130000,
      maxBuffer: 10 * 1024 * 1024,
      encoding: 'utf8',
    });
    const durationMs = Date.now() - started;
    const data = JSON.parse(stdout);
    const usage = data.usage || data.tokenUsage || data.stats || {};
    return {
      finalText: data.result ?? data.response ?? data.text ?? stdout,
      inputTokens: usage.input_tokens ?? usage.inputTokens ?? usage.prompt_tokens ?? 0,
      outputTokens: usage.output_tokens ?? usage.outputTokens ?? usage.completion_tokens ?? 0,
      model: data.model ?? opts.model ?? 'agy-default',
      durationMs,
    };
  } finally {
    rmSync(tmpHome, { recursive: true, force: true });
    rmSync(workDir, { recursive: true, force: true });
  }
}

function detectCodexDefaultModel(explicitModel) {
  if (explicitModel) return explicitModel;
  const cachePath = join(homedir(), '.codex/models_cache.json');
  if (existsSync(cachePath)) {
    try {
      const cache = JSON.parse(readFileSync(cachePath, 'utf8'));
      const firstSlug = cache?.models?.[0]?.slug;
      if (firstSlug) return firstSlug;
    } catch {
      // ignore
    }
  }
  return 'codex-default';
}

function aggregateArm(results) {
  const count = results.length;
  const codeResults = results.filter((r) => r.kind === 'code');
  const passCount = results.filter((r) => r.functionalPass).length;
  const avg = (arr, fn) => (arr.length ? Math.round((arr.reduce((s, x) => s + fn(x), 0) / arr.length) * 10) / 10 : 0);

  return {
    tasks: count,
    functionalPassRate: Math.round((passCount / count) * 1000) / 10,
    avgQualityScore: avg(results, (r) => r.qualityScore),
    avgLoc: avg(codeResults, (r) => r.loc),
    avgMaxNesting: avg(codeResults, (r) => r.maxNesting),
    totalPrematureAbstractions: codeResults.reduce((s, r) => s + (r.prematureAbstractions ?? 0), 0),
    avgInputTokens: Math.round(avg(results, (r) => r.inputTokens ?? 0)),
    avgOutputTokens: Math.round(avg(results, (r) => r.outputTokens ?? 0)),
    avgTotalTokens: Math.round(avg(results, (r) => r.totalTokens ?? (r.inputTokens ?? 0) + (r.outputTokens ?? 0))),
    avgDurationMs: Math.round(avg(results, (r) => r.durationMs)),
  };
}

const opts = parseArgs(process.argv.slice(2));
const selectedTasks = opts.tasks === 'all'
  ? TASKS
  : TASKS.filter((t) => opts.tasks.split(',').includes(t.id));

const runFn = opts.runner === 'agy' ? runAgy : runCodex;
const resolvedModel = opts.runner === 'codex'
  ? detectCodexDefaultModel(opts.model)
  : (opts.model || 'agy-default');

const armsOutput = {};
for (const arm of opts.arms) {
  const armResults = [];
  for (const task of selectedTasks) {
    process.stdout.write(`Running [${arm}] ${task.id}... `);
    const res = runFn(task.prompt, arm, opts, task);
    const scored = scoreTaskResult(task, res.finalText, res);
    armResults.push(scored);
    console.log(
      `pass=${scored.functionalPass} quality=${scored.qualityScore} loc=${scored.loc} inTok=${scored.inputTokens} outTok=${scored.outputTokens} totTok=${scored.totalTokens} (${Math.round(scored.durationMs / 1000)}s)`
    );
  }
  armsOutput[arm] = {
    summary: aggregateArm(armResults),
    results: armResults,
  };
}

const report = {
  generatedAt: new Date().toISOString(),
  runner: opts.runner,
  model: resolvedModel,
  reasoningEffort: opts.reasoning,
  taskCount: selectedTasks.length,
  arms: armsOutput,
};

mkdirSync(dirname(opts.out), { recursive: true });
writeFileSync(opts.out, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
console.log(`\nSaved benchmark results to ${opts.out}`);
