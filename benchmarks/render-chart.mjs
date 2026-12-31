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
const ALL_ARMS = ['baseline', 'ponytail', 'mr-clean', 'mr-clean+ponytail', 'mr-clean-overlay+ponytail'];
const armOrder = ALL_ARMS.filter((arm) => datasets.some((d) => d.arms[arm]?.results?.length));

const labels = {
  baseline: 'Baseline (no skill)',
  ponytail: 'Ponytail (MIT)',
  'mr-clean': 'Mr.Clean',
  'mr-clean+ponytail': 'Mr.Clean + Ponytail',
  'mr-clean-overlay+ponytail': 'Mr.Clean Overlay + Ponytail',
};

const shortLabels = {
  baseline: 'Baseline',
  ponytail: 'Ponytail',
  'mr-clean': 'Mr.Clean',
  'mr-clean+ponytail': '+Ponytail',
  'mr-clean-overlay+ponytail': 'Overlay+Pt',
};

const colors = {
  baseline: '#64748B',
  ponytail: '#F59E0B',
  'mr-clean': '#0EA5E9',
  'mr-clean+ponytail': '#10B981',
  'mr-clean-overlay+ponytail': '#8B5CF6',
};

const avg = (arr, fn) =>
  arr.length ? Math.round((arr.reduce((s, x) => s + fn(x), 0) / arr.length) * 10) / 10 : 0;

const totalTok = (r) => r.totalTokens ?? (r.inputTokens ?? 0) + (r.outputTokens ?? 0);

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
    avgInputTokens: Math.round(avg(allResults, (r) => r.inputTokens ?? 0)),
    avgOutputTokens: Math.round(avg(allResults, (r) => r.outputTokens ?? 0)),
    avgTotalTokens: Math.round(avg(allResults, totalTok)),
    avgDurationMs: Math.round(avg(allResults, (r) => r.durationMs)),
  };
}

const overall = Object.fromEntries(armOrder.map((a) => [a, aggregateAll(a)]));
const totalRuns = armOrder.reduce((s, a) => s + overall[a].runs, 0);
const modelListText = datasets.map((d) => `\`${d.model}\` (${d.runner}, ${d.reasoningEffort})`).join(' · ');

const mdLines = [
  '# Benchmark Results',
  '',
  `- **Updated:** ${new Date().toISOString().slice(0, 10)}`,
  `- **Models (${datasets.length}):** ${modelListText}`,
  `- **Total Runs:** ${totalRuns} (${datasets.length} models × ${armOrder.length} arms × ${datasets[0]?.taskCount ?? 0} controlled tasks, isolated config/home per arm)`,
  '',
  '## Overall Summary (All Models Combined)',
  '',
  '| Arm | Runs | Pass | Quality | Avg LOC | Premature | Avg Input Tok | Avg Output Tok | Avg Total Tok | Avg Time |',
  '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|',
];

for (const arm of armOrder) {
  const s = overall[arm];
  mdLines.push(
    `| ${labels[arm]} | ${s.runs} | ${s.functionalPassRate}% | ${s.avgQualityScore}/100 | ${s.avgLoc} | ${s.totalPrematureAbstractions} | ${s.avgInputTokens} | ${s.avgOutputTokens} | ${s.avgTotalTokens} | ${(s.avgDurationMs / 1000).toFixed(1)}s |`
  );
}

mdLines.push(
  '',
  '## Per-Model Summary',
  '',
  '| Model (Effort) | Arm | Pass | Quality | Avg LOC | Premature | Avg Input Tok | Avg Output Tok | Avg Total Tok | Avg Time |',
  '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|'
);

for (const d of datasets) {
  for (const arm of armOrder) {
    const results = d.arms[arm]?.results;
    const s = d.arms[arm]?.summary;
    if (!s || !results?.length) continue;
    const avgIn = s.avgInputTokens ?? Math.round(avg(results, (r) => r.inputTokens ?? 0));
    const avgOut = s.avgOutputTokens ?? Math.round(avg(results, (r) => r.outputTokens ?? 0));
    const avgTot = s.avgTotalTokens ?? Math.round(avg(results, totalTok));
    mdLines.push(
      `| \`${d.model}\` (${d.reasoningEffort}) | ${labels[arm]} | ${s.functionalPassRate}% | ${s.avgQualityScore}/100 | ${s.avgLoc} | ${s.totalPrematureAbstractions} | ${avgIn} | ${avgOut} | ${avgTot} | ${(s.avgDurationMs / 1000).toFixed(1)}s |`
    );
  }
}

for (const d of datasets) {
  mdLines.push(
    '',
    `## Per-Task Breakdown — \`${d.model}\` (${d.runner}, ${d.reasoningEffort})`,
    '',
    '| Task | Arm | Pass | Quality | LOC | Nesting | Input Tok | Output Tok | Total Tok |',
    '|---|---|---:|---:|---:|---:|---:|---:|---:|'
  );
  const firstResults = d.arms[armOrder[0]]?.results ?? [];
  for (let i = 0; i < firstResults.length; i += 1) {
    for (const arm of armOrder) {
      const r = d.arms[arm]?.results?.[i];
      if (!r) continue;
      mdLines.push(
        `| ${r.taskId} | ${labels[arm]} | ${r.functionalPass ? 'Yes' : 'No'} | ${r.qualityScore} | ${r.kind === 'code' ? r.loc : '-'} | ${r.kind === 'code' ? r.maxNesting : '-'} | ${r.inputTokens ?? 0} | ${r.outputTokens ?? 0} | ${totalTok(r)} |`
      );
    }
  }
}

mkdirSync(dirname(mdOutPath), { recursive: true });
writeFileSync(mdOutPath, `${mdLines.join('\n')}\n`, 'utf8');

// Build 4-panel SVG chart from overall multi-model aggregates
const maxTotalTok = Math.max(...armOrder.map((a) => overall[a].avgTotalTokens), 1);
const maxOutTok = Math.max(...armOrder.map((a) => overall[a].avgOutputTokens), 1);
const maxLoc = Math.max(...armOrder.map((a) => overall[a].avgLoc), 1);

const metrics = [
  { title: 'Quality Score (0-100)', getVal: (s) => s.avgQualityScore, max: 100, fmt: (v) => `${v}` },
  { title: 'Avg Total Tokens (in+out, lower = cheaper)', getVal: (s) => s.avgTotalTokens, max: Math.ceil(maxTotalTok * 1.1), fmt: (v) => `${v}` },
  { title: 'Avg Output Tokens (lower = cheaper)', getVal: (s) => s.avgOutputTokens, max: Math.ceil(maxOutTok * 1.1), fmt: (v) => `${v}` },
  { title: 'Avg Code LOC (lower = leaner)', getVal: (s) => s.avgLoc, max: Math.ceil(maxLoc * 1.1), fmt: (v) => `${v}` },
];

const SANS = '-apple-system, BlinkMacSystemFont, Segoe UI, Helvetica, Arial, sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const modelShort = datasets.map((d) => `${d.model} (${d.reasoningEffort})`).join('  ·  ');

const cardHeight = 46 + armOrder.length * 24 + 8;
const rowStep = cardHeight + 16;
const svgHeight = 112 + rowStep * 2 + 12;

const svgParts = [
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 ${svgHeight}" width="840" height="${svgHeight}" role="img" aria-label="Mr.Clean ${datasets.length}-model benchmark results">`,
  `  <rect x="1" y="1" width="838" height="${svgHeight - 2}" rx="12" fill="#0F172A" stroke="#334155" stroke-width="1.5"/>`,
  `  <text x="28" y="36" font-family="${SANS}" font-size="18" font-weight="700" fill="#F8FAFC">Mr.Clean ${datasets.length}-Model Benchmark (${totalRuns} isolated runs)</text>`,
  `  <text x="28" y="58" font-family="${SANS}" font-size="12" fill="#94A3B8">${modelShort}</text>`,
];

let lx = 28;
for (const arm of armOrder) {
  const lbl = labels[arm];
  svgParts.push(`  <rect x="${lx}" y="72" width="11" height="11" rx="3" fill="${colors[arm]}"/>`);
  svgParts.push(`  <text x="${lx + 16}" y="82" font-family="${SANS}" font-size="11.5" font-weight="500" fill="#E2E8F0">${lbl}</text>`);
  lx += 24 + lbl.length * 6.5 + 16;
}
svgParts.push(`  <line x1="28" y1="96" x2="812" y2="96" stroke="#1E293B" stroke-width="1"/>`);

metrics.forEach((m, idx) => {
  const col = idx % 2;
  const row = Math.floor(idx / 2);
  const bx = 28 + col * 402;
  const by = 112 + row * rowStep;

  svgParts.push(`  <rect x="${bx}" y="${by}" width="382" height="${cardHeight}" rx="10" fill="#1E293B" stroke="#334155"/>`);
  svgParts.push(`  <text x="${bx + 16}" y="${by + 25}" font-family="${SANS}" font-size="13" font-weight="600" fill="#F1F5F9">${m.title}</text>`);

  armOrder.forEach((arm, aIdx) => {
    const s = overall[arm];
    const val = m.getVal(s);
    const barY = by + 42 + aIdx * 24;
    const barMaxW = 190;
    const barW = Math.max(4, Math.round((val / m.max) * barMaxW));
    svgParts.push(`  <text x="${bx + 16}" y="${barY + 11}" font-family="${SANS}" font-size="11.5" fill="#CBD5E1">${shortLabels[arm]}</text>`);
    svgParts.push(`  <rect x="${bx + 104}" y="${barY}" width="${barMaxW}" height="14" rx="4" fill="#0F172A"/>`);
    svgParts.push(`  <rect x="${bx + 104}" y="${barY}" width="${barW}" height="14" rx="4" fill="${colors[arm]}"/>`);
    svgParts.push(`  <text x="${bx + 366}" y="${barY + 11}" text-anchor="end" font-family="${MONO}" font-size="11.5" font-weight="600" fill="#F8FAFC">${m.fmt(val)}</text>`);
  });
});

svgParts.push('</svg>');
mkdirSync(dirname(svgOutPath), { recursive: true });
writeFileSync(svgOutPath, `${svgParts.join('\n')}\n`, 'utf8');
console.log(`Rendered ${mdOutPath} and ${svgOutPath} from ${datasets.length} model files (${totalRuns} runs).`);
