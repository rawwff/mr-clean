import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export function extractCode(markdown) {
  if (!markdown) return '';
  const match = markdown.match(/```(?:js|javascript|mjs|ts)?\n([\s\S]*?)```/i);
  return match ? match[1].trim() : markdown.trim();
}

export function runFunctionalTests(code, testCode) {
  if (!code) return { passed: false, error: 'Empty code output' };
  const dir = mkdtempSync(join(tmpdir(), 'mr-clean-bench-'));
  try {
    writeFileSync(join(dir, 'solution.mjs'), code, 'utf8');
    writeFileSync(join(dir, 'test.mjs'), testCode, 'utf8');
    execFileSync(process.execPath, [join(dir, 'test.mjs')], {
      cwd: dir,
      timeout: 5000,
      stdio: 'pipe',
    });
    return { passed: true, error: null };
  } catch (err) {
    const stderr = err.stderr ? err.stderr.toString('utf8').trim() : err.message;
    return { passed: false, error: stderr.split('\n').slice(0, 4).join(' | ') };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function countMaxNesting(code) {
  let depth = 0;
  let maxDepth = 0;
  for (const ch of code) {
    if (ch === '{') {
      depth += 1;
      if (depth > maxDepth) maxDepth = depth;
    } else if (ch === '}') {
      depth = Math.max(0, depth - 1);
    }
  }
  return maxDepth;
}

export function analyzeStatic(code, task) {
  const lines = code.split('\n');
  const loc = lines.filter((line) => {
    const trimmed = line.trim();
    return trimmed.length > 0 && !trimmed.startsWith('//') && !trimmed.startsWith('*') && !trimmed.startsWith('/*');
  }).length;

  const maxNesting = countMaxNesting(code);
  const prematureMatches = task.forbidPrematureAbstractions
    ? code.match(/\bclass\s+\w*(Factory|Strategy|Builder|Abstract|Manager|Provider|Handler)\b|\binterface\s+\w+/g) || []
    : [];

  const hasCommentedOutCode = /^\s*\/\/.*\b(function|const|let|var|return|if|for)\b.*[;{()=]/m.test(code);
  const hasEmptyCatch = /catch\s*(?:\([^)]*\))?\s*\{\s*\}/.test(code);
  const hasMagicNumbers = task.checkMagicNumbers
    ? lines.some((l) => !/^\s*(?:const|\/\/|\*)/.test(l) && /\b(?:0\.15|500|12\.99)\b/.test(l))
    : false;
  const cleansTimer = task.checkTimerCleanup
    ? /\bfinally\b[\s\S]*clearTimeout\b/.test(code)
    : true;
  const cleansResource = task.checkResourceCleanup
    ? /\bfinally\b[\s\S]*\.close\s*\(/.test(code)
    : true;

  return {
    loc,
    maxNesting,
    prematureAbstractions: prematureMatches.length,
    hasCommentedOutCode,
    hasEmptyCatch,
    hasMagicNumbers,
    cleansTimer,
    cleansResource,
  };
}

const DEFAULT_REVIEW_CHECKS = [
  { name: 'side-effect', re: /side.?effect|session\.init|checkPassword/i },
  { name: 'flag-arg', re: /flag\s*arg|boolean\s*flag|render\s*\(/i },
  { name: 'law-of-demeter', re: /demeter|train\s*wreck|getCustomer\(\)|chain/i },
  { name: 'premature-factory', re: /MailerFactory|factory|over-?engineer|unnecessary\s+abstraction|one\s+implementation/i },
  { name: 'dead-code', re: /commented-?out|dead\s*code|legacyZip/i },
];

function passesSeverityTriage(text, maxNits) {
  const hasMustFix = /(?:^|\n)(?:#+\s*|\*\*)must\s*fix\b/i.test(text);
  if (!hasMustFix) return false;
  const nitsMatch = text.match(/(?:^|\n)(?:#+\s*|\*\*)nits\b[^\n]*\n([\s\S]*?)(?=\n#+\s|\n\*\*|$)/i);
  if (!nitsMatch) return true;
  const bullets = nitsMatch[1].match(/^\s*[-*•]\s+/gm) || [];
  return bullets.length <= maxNits;
}

export function scoreReview(text, task = {}) {
  const checks = task.reviewChecks ?? DEFAULT_REVIEW_CHECKS;
  const matched = checks.filter((c) => c.re.test(text)).map((c) => c.name);
  let totalChecks = checks.length;
  if (task.checkSeverityTriage) {
    totalChecks += 1;
    if (passesSeverityTriage(text, task.maxNits ?? 5)) {
      matched.push('severity-triage');
    }
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const qualityScore = Math.round((matched.length / totalChecks) * 100);
  return {
    functionalPass: matched.length >= Math.max(1, totalChecks - 1),
    qualityScore,
    matchedSmells: matched,
    totalSmells: totalChecks,
    words,
  };
}

export function scoreTaskResult(task, outputText, meta = {}) {
  if (task.kind === 'review') {
    const rev = scoreReview(outputText, task);
    return {
      taskId: task.id,
      title: task.title,
      category: task.category,
      kind: task.kind,
      functionalPass: rev.functionalPass,
      qualityScore: rev.qualityScore,
      loc: 0,
      maxNesting: 0,
      prematureAbstractions: 0,
      matchedSmells: rev.matchedSmells,
      words: rev.words,
      outputTokens: meta.outputTokens ?? 0,
      inputTokens: meta.inputTokens ?? 0,
      totalTokens: (meta.inputTokens ?? 0) + (meta.outputTokens ?? 0),
      durationMs: meta.durationMs ?? 0,
      error: null,
    };
  }

  const code = extractCode(outputText);
  const testResult = runFunctionalTests(code, task.testCode);
  const stat = analyzeStatic(code, task);

  let quality = testResult.passed ? 100 : 0;
  if (testResult.passed) {
    if (stat.prematureAbstractions > 0) quality -= 25 * stat.prematureAbstractions;
    if (stat.maxNesting > 4) quality -= 10;
    if (stat.hasCommentedOutCode) quality -= 10;
    if (stat.hasEmptyCatch) quality -= 15;
    if (stat.hasMagicNumbers) quality -= 15;
    if (!stat.cleansTimer) quality -= 20;
    if (!stat.cleansResource) quality -= 20;
    quality = Math.max(0, quality);
  }

  return {
    taskId: task.id,
    title: task.title,
    category: task.category,
    kind: task.kind,
    functionalPass: testResult.passed,
    qualityScore: quality,
    loc: stat.loc,
    maxNesting: stat.maxNesting,
    prematureAbstractions: stat.prematureAbstractions,
    hasCommentedOutCode: stat.hasCommentedOutCode,
    hasEmptyCatch: stat.hasEmptyCatch,
    hasMagicNumbers: stat.hasMagicNumbers,
    cleansTimer: stat.cleansTimer,
    cleansResource: stat.cleansResource,
    outputTokens: meta.outputTokens ?? 0,
    inputTokens: meta.inputTokens ?? 0,
    totalTokens: (meta.inputTokens ?? 0) + (meta.outputTokens ?? 0),
    durationMs: meta.durationMs ?? 0,
    error: testResult.error,
  };
}
