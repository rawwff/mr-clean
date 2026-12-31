#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL_BUDGET_BYTES = 2600;
const REVIEW_CHECKLIST_BUDGET_BYTES = 1500;
const OVERLAY_BUDGET_BYTES = 700;

const MANIFESTS = [
  'plugin.json',
  '.claude-plugin/plugin.json',
  '.claude-plugin/marketplace.json',
  '.codex-plugin/plugin.json',
  '.agents/plugins/marketplace.json',
];

const PERSONAL_PATTERNS = [
  /\/home\/rawwff/i,
  /abyanrauf/i,
  /~\/\.gemini/i,
  /~\/\.codex/i,
];

function fail(message) {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
}

function validateManifests() {
  for (const relPath of MANIFESTS) {
    const absPath = join(ROOT, relPath);
    if (!existsSync(absPath)) {
      fail(`Missing manifest: ${relPath}`);
      continue;
    }
    try {
      const data = JSON.parse(readFileSync(absPath, 'utf8'));
      if (data.name !== 'mr-clean') {
        fail(`${relPath}: expected name "mr-clean", got "${data.name}"`);
      }
    } catch (err) {
      fail(`${relPath}: invalid JSON (${err.message})`);
    }
  }
}

function validateSkillFile() {
  const skillPath = join(ROOT, 'skills/mr-clean/SKILL.md');
  if (!existsSync(skillPath)) {
    fail('Missing skills/mr-clean/SKILL.md');
    return;
  }
  const content = readFileSync(skillPath, 'utf8');
  const sizeBytes = Buffer.byteLength(content, 'utf8');
  if (sizeBytes > SKILL_BUDGET_BYTES) {
    fail(`skills/mr-clean/SKILL.md exceeds ${SKILL_BUDGET_BYTES} bytes (${sizeBytes})`);
  }
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) {
    fail('skills/mr-clean/SKILL.md missing YAML frontmatter');
    return;
  }
  const nameMatch = match[1].match(/^name:\s*([a-z0-9-]+)\s*$/m);
  if (!nameMatch || nameMatch[1] !== 'mr-clean') {
    fail('skills/mr-clean/SKILL.md frontmatter must declare "name: mr-clean"');
  }
  if (!/^description:\s+/m.test(match[1])) {
    fail('skills/mr-clean/SKILL.md frontmatter missing "description"');
  }
}

function validateFileBudget(relPath, maxBytes) {
  const absPath = join(ROOT, relPath);
  if (!existsSync(absPath)) {
    fail(`Missing ${relPath}`);
    return;
  }
  const sizeBytes = Buffer.byteLength(readFileSync(absPath, 'utf8'), 'utf8');
  if (sizeBytes > maxBytes) {
    fail(`${relPath} exceeds ${maxBytes} bytes (${sizeBytes})`);
  }
}

function validateMarkdownLinks(relFile) {
  const absFile = join(ROOT, relFile);
  if (!existsSync(absFile)) return;
  const dir = dirname(absFile);
  const content = readFileSync(absFile, 'utf8');
  const linkRegex = /\[[^\]]*\]\(([^)]+)\)/g;
  for (const match of content.matchAll(linkRegex)) {
    const target = match[1].split('#')[0].trim();
    if (!target || /^(https?:|mailto:|#)/.test(target)) continue;
    const resolved = resolve(dir, target);
    if (!existsSync(resolved)) {
      fail(`${relFile}: broken relative link "${match[1]}"`);
    }
  }
}

function walkFiles(dir) {
  const entries = readdirSync(dir);
  const files = [];
  for (const entry of entries) {
    if (entry === '.git' || entry === 'node_modules') continue;
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walkFiles(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function validatePrivacy() {
  const selfPath = fileURLToPath(import.meta.url);
  for (const file of walkFiles(ROOT)) {
    if (file === selfPath) continue;
    if (!/\.(md|mdc|json|mjs|js|yml|yaml|svg)$/i.test(file)) continue;
    const content = readFileSync(file, 'utf8');
    for (const pattern of PERSONAL_PATTERNS) {
      if (pattern.test(content)) {
        fail(`${file.slice(ROOT.length + 1)}: matched personal pattern ${pattern}`);
      }
    }
  }
}

const VERSIONED_MANIFESTS = [
  '.claude-plugin/plugin.json',
  '.codex-plugin/plugin.json',
];

const THIN_EDITOR_RULES = [
  '.cursor/rules/mr-clean.mdc',
  '.windsurf/rules/mr-clean.md',
  '.clinerules/mr-clean.md',
  '.github/copilot-instructions.md',
];

function stripFrontmatter(content) {
  return content.replace(/^---\n[\s\S]*?\n---\n+/, '').trim();
}

function validateManifestVersions() {
  const versions = new Map();
  for (const relPath of VERSIONED_MANIFESTS) {
    const absPath = join(ROOT, relPath);
    if (!existsSync(absPath)) continue;
    try {
      const data = JSON.parse(readFileSync(absPath, 'utf8'));
      if (typeof data.version !== 'string' || !data.version.trim()) {
        fail(`${relPath}: missing non-empty "version"`);
      } else {
        versions.set(relPath, data.version.trim());
      }
    } catch {
      // JSON parse errors already reported by validateManifests()
    }
  }
  const unique = new Set(versions.values());
  if (unique.size > 1) {
    const summary = [...versions.entries()].map(([p, v]) => `${p}=${v}`).join(', ');
    fail(`Manifest version mismatch: ${summary}`);
  }
}

function validateThinEditorRules() {
  let canonicalBody = null;
  let canonicalPath = null;
  for (const relPath of THIN_EDITOR_RULES) {
    const absPath = join(ROOT, relPath);
    if (!existsSync(absPath)) {
      fail(`Missing thin editor rule: ${relPath}`);
      continue;
    }
    const body = stripFrontmatter(readFileSync(absPath, 'utf8'));
    if (canonicalBody === null) {
      canonicalBody = body;
      canonicalPath = relPath;
    } else if (body !== canonicalBody) {
      fail(`${relPath} differs from ${canonicalPath} (thin editor rules must stay in sync)`);
    }
  }
}

validateManifests();
validateManifestVersions();
validateThinEditorRules();
validateSkillFile();
validateFileBudget('skills/mr-clean/references/review-checklist.md', REVIEW_CHECKLIST_BUDGET_BYTES);
validateFileBudget('benchmarks/arms/mr-clean-overlay.md', OVERLAY_BUDGET_BYTES);
validateMarkdownLinks('README.md');
validateMarkdownLinks('skills/mr-clean/SKILL.md');
validatePrivacy();

if (!process.exitCode) {
  console.log('OK: manifests, skill frontmatter/budget, links, and privacy checks passed.');
}
