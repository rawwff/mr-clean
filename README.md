<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" width="320" alt="Mr.Clean — Clean Code first, patterns on demand">
  </picture>
</p>

<p align="center">
  <em>Clean Code always on. GoF Design Patterns strictly on demand.</em>
</p>

<p align="center">
  <a href="https://github.com/rawwff/mr-clean/actions/workflows/ci.yml"><img src="https://github.com/rawwff/mr-clean/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/core-~6.5%20KB%20%C2%B7%200%20hooks-0EA5E9?style=flat-square" alt="Core ~6.5 KB, 0 hooks">
  <img src="https://img.shields.io/badge/works%20with-7%20agents%20%26%20editors-111827?style=flat-square" alt="Works with 7 agents and editors">
  <img src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square" alt="MIT license">
</p>

---

Most bad code is not missing a design pattern — it is missing a good name and a smaller function. Applying a pattern to messy code just hides the mess behind an interface.

**Mr.Clean** (`mr-clean`) puts *Clean Code* (Robert C. Martin) into every edit and gates *GoF Design Patterns* behind the **rule of three**, with zero lifecycle hooks, zero runtime dependencies, and progressive on-demand loading.

## Before / After

You ask an AI agent to handle two checkout discount tiers (`standard` and `vip`). Without discipline, it builds an interface, two strategy classes, and a context wrapper.

With **Mr.Clean**:

```js
const DISCOUNT_BY_TIER = { standard: 0, vip: 0.1 };

export function calculatePrice(subtotal, tier) {
  if (!Number.isFinite(subtotal) || subtotal < 0) throw new RangeError('Invalid subtotal');
  if (!(tier in DISCOUNT_BY_TIER)) throw new Error(`Unknown tier: ${tier}`);
  return Math.round(subtotal * (1 - DISCOUNT_BY_TIER[tier]) * 100) / 100;
}
```

## Benchmark Results

Measured on 6 controlled single-turn tasks (refactoring, over-engineering trap, boundary/null validation, stdlib date formatting, async `AbortController` timeout, and 5-smell code review) using `codex exec` (`gpt-reserve`, `reasoning: low`) with isolated temporary `CODEX_HOME` per arm:

<p align="center">
  <img src="assets/benchmark.svg" width="760" alt="Mr.Clean 3-arm benchmark results comparing Baseline, Mr.Clean, and Mr.Clean + Ponytail">
</p>

| Arm | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 83.3% | 90/100 | 18.8 | 0 | 163 | 6.2s |
| **Mr.Clean** | **100%** | **98.3/100** | **16.8** | **0** | **165** | 6.4s |
| **Mr.Clean + Ponytail** | **100%** | **96.7/100** | **16.6** | **0** | **170** | 6.4s |

- **100% pass rate & 5/5 smells caught** on code review (baseline missed 3 of 5 smells).
- **Leaner code (`16.8` vs `18.8` LOC)** with **~0 token overhead** (`165` vs `163` output tokens).
- **Conflict-free with `ponytail`:** combining both keeps 100% pass rate and achieves the lowest average LOC (`16.6`).

Full per-task breakdown and reproduction instructions: [benchmarks/results/latest.md](./benchmarks/results/latest.md) · [benchmarks/README.md](./benchmarks/README.md).

## What's Inside

- [`skills/mr-clean/SKILL.md`](./skills/mr-clean/SKILL.md) — Always-on core (~60 lines / ~6.5 KB): naming with scope rules, small functions + anti-dogma guard, Data/Object Anti-Symmetry, Law of Demeter, idiomatic error handling, boundaries, F.I.R.S.T. tests, SOLID, Ch. 11 separation of construction/use, Kent Beck's 4 Simple Design rules, concurrency hygiene, scoped Boy Scout edits, and the 3-point Pattern Gate.
- [`skills/mr-clean/references/gof-catalog.md`](./skills/mr-clean/references/gof-catalog.md) — All 23 GoF patterns (with varying aspects & Consequences) and `smell → pattern` lookup (loaded **only** after the pattern gate passes).
- [`skills/mr-clean/references/review-checklist.md`](./skills/mr-clean/references/review-checklist.md) — Structured code-review triage and output format (loaded **only** during reviews).
- [`skills/mr-clean/references/examples.md`](./skills/mr-clean/references/examples.md) — Compact Before → After micro-examples (loaded **only** when concrete illustrations help).
- **Thin editor rules** — [Cursor](./.cursor/rules/mr-clean.mdc), [Windsurf](./.windsurf/rules/mr-clean.md), [Cline](./.clinerules/mr-clean.md), and [GitHub Copilot](./.github/copilot-instructions.md).

## Installation

### Skills CLI (`npx skills`)

```bash
npx skills add rawwff/mr-clean
```

### Claude Code (Plugin Marketplace)

```text
/plugin marketplace add rawwff/mr-clean
/plugin install mr-clean@mr-clean
```

### Antigravity / Codex / `.agents` (Global or Per-Project)

```bash
git clone https://github.com/rawwff/mr-clean.git ~/mr-clean
mkdir -p ~/.agents/skills
ln -s ~/mr-clean/skills/mr-clean ~/.agents/skills/mr-clean
```

For per-project installation, copy `skills/mr-clean/` to `.agents/skills/mr-clean` inside your repository.

### Cursor / Windsurf / Cline / GitHub Copilot

Copy the matching rule file into your project root:
- **Cursor:** `.cursor/rules/mr-clean.mdc`
- **Windsurf:** `.windsurf/rules/mr-clean.md`
- **Cline:** `.clinerules/mr-clean.md`
- **GitHub Copilot:** `.github/copilot-instructions.md`

## Usage

Once installed, `mr-clean` activates automatically when writing, editing, refactoring, or reviewing code, or explicitly via `/mr-clean`.

### Optional: Force Always-On in `AGENTS.md` / `CLAUDE.md`

`mr-clean` ships with **no lifecycle hooks** to avoid token waste on non-coding turns. If you want it strictly active on every coding task, add these two lines to your `AGENTS.md` or `CLAUDE.md`:

```markdown
Load `mr-clean` before writing, editing, refactoring, or reviewing code in any language.
Follow repo conventions first; state `Pattern — force` in one line only when a GoF pattern is actually introduced.
```

## Works With Other Skills

- **Minimalist / YAGNI skills (e.g., `ponytail`):** They decide *how little* to build; `mr-clean` decides *how cleanly* those lines read.
- **Comment-hygiene filters:** Purposeful trade-off or debt markers (e.g., `ponytail:` comments) are preserved as valid consequence warnings.
- **Repo conventions & tests:** Existing project style and test frameworks always take precedence over generic defaults.

## Sources

- Robert C. Martin, *Clean Code: A Handbook of Agile Software Craftsmanship* (2008)
- Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (1994)

## Contributing & License

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md). Licensed under [MIT](./LICENSE).
