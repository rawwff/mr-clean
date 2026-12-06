#!/usr/bin/env node
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const inputPath = process.argv[2] ? resolve(process.argv[2]) : join(ROOT, 'benchmarks/results/latest.json');
const mdOutPath = join(ROOT, 'benchmarks/results/latest.md');
const svgOutPath = join(ROOT, 'assets/benchmark.svg');

const data = JSON.parse(readFileSync(inputPath, 'utf8'));
const armOrder = ['baseline', 'mr-clean', 'mr-clean+ponytail'].filter((a) => data.arms[a]);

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

const mdLines = [
  '# Benchmark Results',
  '',
  `- **Date:** ${data.generatedAt.slice(0, 10)}`,
  `- **Runner:** \`${data.runner}\` (model: \`${data.model}\`, reasoning: \`${data.reasoningEffort}\`)`,
  `- **Scope:** ${data.taskCount} controlled single-turn tasks (5 ES module coding + 1 code review), isolated \`CODEX_HOME\` per arm`,
  '',
  '## Summary',
  '',
  '| Arm | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |',
  '|---|---:|---:|---:|---:|---:|---:|',
];

for (const arm of armOrder) {
  const s = data.arms[arm].summary;
  mdLines.push(
    `| ${labels[arm] || arm} | ${s.functionalPassRate}% | ${s.avgQualityScore}/100 | ${s.avgLoc} | ${s.totalPrematureAbstractions} | ${s.avgOutputTokens} | ${(s.avgDurationMs / 1000).toFixed(1)}s |`
  );
}

mdLines.push('', '## Per-Task Breakdown', '', '| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |', '|---|---|---:|---:|---:|---:|---:|');

const firstArmResults = data.arms[armOrder[0]].results;
for (let i = 0; i < firstArmResults.length; i += 1) {
  for (const arm of armOrder) {
    const r = data.arms[arm].results[i];
    mdLines.push(
      `| ${r.taskId} | ${labels[arm] || arm} | ${r.functionalPass ? 'Yes' : 'No'} | ${r.qualityScore} | ${r.kind === 'code' ? r.loc : '-'} | ${r.kind === 'code' ? r.maxNesting : '-'} | ${r.outputTokens} |`
    );
  }
}

mkdirSync(dirname(mdOutPath), { recursive: true });
writeFileSync(mdOutPath, `${mdLines.join('\n')}\n`, 'utf8');

// Build crisp neutral-card SVG readable on both GitHub light & dark themes
const maxTokens = Math.max(...armOrder.map((a) => data.arms[a].summary.avgOutputTokens), 1);
const maxLoc = Math.max(...armOrder.map((a) => data.arms[a].summary.avgLoc), 1);

const metrics = [
  { title: 'Quality Score (0-100)', getVal: (s) => s.avgQualityScore, max: 100, fmt: (v) => `${v}` },
  { title: 'Functional Pass (%)', getVal: (s) => s.functionalPassRate, max: 100, fmt: (v) => `${v}%` },
  { title: 'Avg Code LOC (lower = leaner)', getVal: (s) => s.avgLoc, max: maxLoc * 1.15, fmt: (v) => `${v}` },
  { title: 'Avg Output Tokens (lower = cheaper)', getVal: (s) => s.avgOutputTokens, max: maxTokens * 1.15, fmt: (v) => `${v}` },
];

const svgParts = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 340" width="820" height="340" role="img" aria-label="Mr.Clean 3-arm benchmark results">`,
  `  <rect x="1" y="1" width="818" height="338" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>`,
  `  <text x="28" y="34" font-family="ui-sans-serif, system-ui, sans-serif" font-size="16" font-weight="700" fill="#F8FAFC">Mr.Clean Benchmark (${data.model}, ${data.taskCount} tasks)</text>`,
  `  <text x="28" y="54" font-family="ui-sans-serif, system-ui, sans-serif" font-size="12" fill="#94A3B8">Isolated single-turn runs: Baseline vs. Mr.Clean vs. Mr.Clean + Ponytail</text>`,
];

// Legend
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
    const s = data.arms[arm].summary;
    const val = m.getVal(s);
    const barY = by + 36 + aIdx * 22;
    const barMaxW = 205;
    const barW = Math.max(4, Math.round((val / m.max) * barMaxW));
    svgParts.push(`  <text x="${bx + 14}" y="${barY + 11}" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" fill="#CBD5E1">${arm === 'mr-clean+ponytail' ? '+Ponytail' : arm === 'mr-clean' ? 'Mr.Clean' : 'Baseline'}</text>`);
    svgParts.push(`  <rect x="${bx + 92}" y="${barY}" width="${barW}" height="14" rx="3" fill="${colors[arm]}"/>`);
    svgParts.push(`  <text x="${bx + 98 + barW}" y="${barY + 11}" font-family="ui-monospace, monospace" font-size="11" fill="#F8FAFC">${m.fmt(val)}</text>`);
  });
});

svgParts.push('</svg>');
mkdirSync(dirname(svgOutPath), { recursive: true });
writeFileSync(svgOutPath, `${svgParts.join('\n')}\n`, 'utf8');
console.log(`Rendered ${mdOutPath} and ${svgOutPath}`);
