#!/usr/bin/env node
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RESULTS_DIR = join(ROOT, 'benchmarks/results');
const mdOutPath = join(RESULTS_DIR, 'latest.md');
const svgOutPath = join(ROOT, 'assets/benchmark.svg');

const argPath = process.argv[2] ? resolve(process.argv[2]) : null;
const inputFiles = argPath
  ? [argPath]
  : readdirSync(RESULTS_DIR)
      .filter((f) => f.endsWith('.json') && f !== 'latest.json')
      .sort()
      .map((f) => join(RESULTS_DIR, f));

const datasets = inputFiles.map((p) => JSON.parse(readFileSync(p, 'utf8')));
const armOrder = ['baseline', 'mr-clean', 'mr-clean+ponytail'];

const labels = {
  baseline: 'Baseline (no skill)',
  'mr-clean': 'Mr.Clean',
  'mr-clean+ponytail': 'Mr.Clean + Ponytail',
};

const colors = {
  baseline: '#64748B',
  'mr-clean': '#0EA5E9',
  'mr-clean+ponytail': '#10B981',
};

const avg = (arr, fn) =>
  arr.length ? Math.round((arr.reduce((s, x) => s + fn(x), 0) / arr.length) * 10) / 10 : 0;

function aggregateAll(arm) {
  const allResults = datasets.flatMap((d) => d.arms[arm]?.results ?? []);
  const codeResults = allResults.filter((r) => r.kind === 'code');
  const passCount = allResults.filter((r) => r.functionalPass).length;
  return {
    runs: allResults.length,
    functionalPassRate: allResults.length ? Math.round((passCount / allResults.length) * 1000) / 10 : 0,
    avgQualityScore: avg(allResults, (r) => r.qualityScore),
    avgLoc: avg(codeResults, (r) => r.loc),
    totalPrematureAbstractions: codeResults.reduce((s, r) => s + (r.prematureAbstractions ?? 0), 0),
    avgOutputTokens: Math.round(avg(allResults, (r) => r.outputTokens)),
    avgDurationMs: Math.round(avg(allResults, (r) => r.durationMs)),
  };
}

const overall = Object.fromEntries(armOrder.map((a) => [a, aggregateAll(a)]));
const totalRuns = datasets.reduce((s, d) => s + d.taskCount * armOrder.length, 0);
const modelListText = datasets.map((d) => `\`${d.model}\` (${d.runner}, ${d.reasoningEffort})`).join(' · ');

const mdLines = [
  '# Benchmark Results',
  '',
  `- **Updated:** ${new Date().toISOString().slice(0, 10)}`,
  `- **Models (${datasets.length}):** ${modelListText}`,
  `- **Total Runs:** ${totalRuns} (${datasets.length} models × 3 arms × 6 controlled tasks, isolated config/home per arm)`,
  '',
  '## Overall Summary (All Models Combined)',
  '',
  '| Arm | Runs | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |',
  '|---|---:|---:|---:|---:|---:|---:|---:|',
];

for (const arm of armOrder) {
  const s = overall[arm];
  mdLines.push(
    `| ${labels[arm]} | ${s.runs} | ${s.functionalPassRate}% | ${s.avgQualityScore}/100 | ${s.avgLoc} | ${s.totalPrematureAbstractions} | ${s.avgOutputTokens} | ${(s.avgDurationMs / 1000).toFixed(1)}s |`
  );
}

mdLines.push(
  '',
  '## Per-Model Summary',
  '',
  '| Model (Effort) | Arm | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |',
  '|---|---|---:|---:|---:|---:|---:|---:|'
);

for (const d of datasets) {
  for (const arm of armOrder) {
    const s = d.arms[arm]?.summary;
    if (!s) continue;
    mdLines.push(
      `| \`${d.model}\` (${d.reasoningEffort}) | ${labels[arm]} | ${s.functionalPassRate}% | ${s.avgQualityScore}/100 | ${s.avgLoc} | ${s.totalPrematureAbstractions} | ${s.avgOutputTokens} | ${(s.avgDurationMs / 1000).toFixed(1)}s |`
    );
  }
}

for (const d of datasets) {
  mdLines.push(
    '',
    `## Per-Task Breakdown — \`${d.model}\` (${d.runner}, ${d.reasoningEffort})`,
    '',
    '| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |',
    '|---|---|---:|---:|---:|---:|---:|'
  );
  const firstResults = d.arms[armOrder[0]].results;
  for (let i = 0; i < firstResults.length; i += 1) {
    for (const arm of armOrder) {
      const r = d.arms[arm].results[i];
      mdLines.push(
        `| ${r.taskId} | ${labels[arm]} | ${r.functionalPass ? 'Yes' : 'No'} | ${r.qualityScore} | ${r.kind === 'code' ? r.loc : '-'} | ${r.kind === 'code' ? r.maxNesting : '-'} | ${r.outputTokens} |`
      );
    }
  }
}

mkdirSync(dirname(mdOutPath), { recursive: true });
writeFileSync(mdOutPath, `${mdLines.join('\n')}\n`, 'utf8');

// Build 4-panel SVG chart from overall 3-model aggregates
const maxTokens = Math.max(...armOrder.map((a) => overall[a].avgOutputTokens), 1);
const maxLoc = Math.max(...armOrder.map((a) => overall[a].avgLoc), 1);

const metrics = [
  { title: 'Quality Score (0-100)', getVal: (s) => s.avgQualityScore, max: 100, fmt: (v) => `${v}` },
  { title: 'Functional Pass (%)', getVal: (s) => s.functionalPassRate, max: 100, fmt: (v) => `${v}%` },
  { title: 'Avg Code LOC (lower = leaner)', getVal: (s) => s.avgLoc, max: maxLoc * 1.18, fmt: (v) => `${v}` },
  { title: 'Avg Output Tokens (lower = cheaper)', getVal: (s) => s.avgOutputTokens, max: maxTokens * 1.22, fmt: (v) => `${v}` },
];

const modelShort = datasets.map((d) => `${d.model} (${d.reasoningEffort})`).join(' · ');

const svgParts = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 340" width="820" height="340" role="img" aria-label="Mr.Clean 3-model benchmark results">`,
  `  <rect x="1" y="1" width="818" height="338" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>`,
  `  <text x="28" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16" font-weight="700" fill="#F8FAFC">Mr.Clean 3-Model Benchmark (${totalRuns} isolated runs)</text>`,
  `  <text x="28" y="54" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#94A3B8">${modelShort}</text>`,
];

let lx = 430;
for (const arm of armOrder) {
  svgParts.push(`  <rect x="${lx}" y="24" width="10" height="10" rx="2" fill="${colors[arm]}"/>`);
  svgParts.push(`  <text x="${lx + 16}" y="33" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#E2E8F0">${labels[arm]}</text>`);
  lx += arm === 'mr-clean' ? 88 : 132;
}

metrics.forEach((m, idx) => {
  const col = idx % 2;
  const row = Math.floor(idx / 2);
  const bx = 28 + col * 392;
  const by = 78 + row * 124;

  svgParts.push(`  <rect x="${bx}" y="${by}" width="372" height="108" rx="8" fill="#1E293B" stroke="#334155"/>`);
  svgParts.push(`  <text x="${bx + 14}" y="${by + 22}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" font-weight="600" fill="#E2E8F0">${m.title}</text>`);

  armOrder.forEach((arm, aIdx) => {
    const s = overall[arm];
    const val = m.getVal(s);
    const barY = by + 36 + aIdx * 22;
    const barMaxW = 195;
    const barW = Math.max(4, Math.round((val / m.max) * barMaxW));
    svgParts.push(`  <text x="${bx + 14}" y="${barY + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#CBD5E1">${arm === 'mr-clean+ponytail' ? '+Ponytail' : arm === 'mr-clean' ? 'Mr.Clean' : 'Baseline'}</text>`);
    svgParts.push(`  <rect x="${bx + 92}" y="${barY}" width="${barW}" height="14" rx="3" fill="${colors[arm]}"/>`);
    svgParts.push(`  <text x="${bx + 98 + barW}" y="${barY + 11}" font-family="ui-monospace, monospace" font-size="11" fill="#F8FAFC">${m.fmt(val)}</text>`);
  });
});

svgParts.push('</svg>');
mkdirSync(dirname(svgOutPath), { recursive: true });
writeFileSync(svgOutPath, `${svgParts.join('\n')}\n`, 'utf8');
console.log(`Rendered ${mdOutPath} and ${svgOutPath} from ${datasets.length} model files (${totalRuns} runs).`);
