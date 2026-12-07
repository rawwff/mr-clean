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
  `- **Total Runs:** ${totalRuns} (${datasets.length} models × 3 arms × ${datasets[0]?.taskCount ?? 0} controlled tasks, isolated config/home per arm)`,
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
  { title: 'Avg Code LOC (lower = leaner)', getVal: (s) => s.avgLoc, max: Math.ceil(maxLoc * 1.1), fmt: (v) => `${v}` },
  { title: 'Avg Output Tokens (lower = cheaper)', getVal: (s) => s.avgOutputTokens, max: Math.ceil(maxTokens * 1.1), fmt: (v) => `${v}` },
];

const SANS = '-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const modelShort = datasets.map((d) => `${d.model} (${d.reasoningEffort})`).join('  ·  ');

const svgParts = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 392" width="840" height="392" role="img" aria-label="Mr.Clean 3-model benchmark results">`,
  `  <rect x="1" y="1" width="838" height="390" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>`,
  `  <text x="28" y="36" font-family="${SANS}" font-size="18" font-weight="700" fill="#F8FAFC">Mr.Clean 3-Model Benchmark (${totalRuns} isolated runs)</text>`,
  `  <text x="28" y="58" font-family="${SANS}" font-size="12" fill="#94A3B8">${modelShort}</text>`,
];

const legendX = { baseline: 28, 'mr-clean': 220, 'mr-clean+ponytail': 335 };
for (const arm of armOrder) {
  const lx = legendX[arm];
  svgParts.push(`  <rect x="${lx}" y="72" width="11" height="11" rx="3" fill="${colors[arm]}"/>`);
  svgParts.push(`  <text x="${lx + 18}" y="82" font-family="${SANS}" font-size="12" font-weight="500" fill="#E2E8F0">${labels[arm]}</text>`);
}
svgParts.push(`  <line x1="28" y1="96" x2="812" y2="96" stroke="#1E293B" stroke-width="1"/>`);

metrics.forEach((m, idx) => {
  const col = idx % 2;
  const row = Math.floor(idx / 2);
  const bx = 28 + col * 402;
  const by = 112 + row * 136;

  svgParts.push(`  <rect x="${bx}" y="${by}" width="382" height="122" rx="10" fill="#1E293B" stroke="#334155"/>`);
  svgParts.push(`  <text x="${bx + 16}" y="${by + 25}" font-family="${SANS}" font-size="13" font-weight="600" fill="#F1F5F9">${m.title}</text>`);

  armOrder.forEach((arm, aIdx) => {
    const s = overall[arm];
    const val = m.getVal(s);
    const barY = by + 42 + aIdx * 24;
    const barMaxW = 190;
    const barW = Math.max(4, Math.round((val / m.max) * barMaxW));
    const armLabel = arm === 'mr-clean+ponytail' ? '+Ponytail' : arm === 'mr-clean' ? 'Mr.Clean' : 'Baseline';
    svgParts.push(`  <text x="${bx + 16}" y="${barY + 11}" font-family="${SANS}" font-size="12" fill="#CBD5E1">${armLabel}</text>`);
    svgParts.push(`  <rect x="${bx + 104}" y="${barY}" width="${barMaxW}" height="14" rx="4" fill="#0F172A"/>`);
    svgParts.push(`  <rect x="${bx + 104}" y="${barY}" width="${barW}" height="14" rx="4" fill="${colors[arm]}"/>`);
    svgParts.push(`  <text x="${bx + 366}" y="${barY + 11}" text-anchor="end" font-family="${MONO}" font-size="12" font-weight="600" fill="#F8FAFC">${m.fmt(val)}</text>`);
  });
});

svgParts.push('</svg>');
mkdirSync(dirname(svgOutPath), { recursive: true });
writeFileSync(svgOutPath, `${svgParts.join('\n')}\n`, 'utf8');
console.log(`Rendered ${mdOutPath} and ${svgOutPath} from ${datasets.length} model files (${totalRuns} runs).`);
