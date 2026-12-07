<p align="center">
  <img src="assets/logo.png" width="220" alt="Mr.Clean — Clean Code and GoF Design Patterns skill for AI coding agents">
</p>

<h1 align="center">Mr.Clean</h1>

<p align="center">
  <strong>Open-source Clean Code &amp; GoF Design Patterns skill for AI coding agents</strong><br>
  <em>Clean Code always on. Design Patterns strictly on demand.</em>
</p>

<p align="center">
  <a href="https://github.com/rawwff/mr-clean/actions/workflows/ci.yml"><img src="https://github.com/rawwff/mr-clean/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/core-~6.5%20KB%20%C2%B7%200%20hooks-0EA5E9?style=flat-square" alt="Core ~6.5 KB, 0 hooks">
  <img src="https://img.shields.io/badge/works%20with-7%20agents%20%26%20editors-111827?style=flat-square" alt="Works with 7 agents and editors">
  <img src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square" alt="MIT license">
</p>

---

Most bad code is not missing a design pattern — it is missing a good name and a smaller function. Applying a pattern to messy code just hides the mess behind an interface.

**Mr.Clean** (`mr-clean`) is a free, MIT-licensed coding skill and ruleset for **Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, and GitHub Copilot**. It applies *Clean Code* (Robert C. Martin) to every edit and gates *GoF Design Patterns* behind the **rule of three**, with zero lifecycle hooks and zero runtime dependencies.

## How Mr.Clean Works

`mr-clean` keeps token overhead low and avoids over-engineering through a three-step workflow:

1. **Clean Code runs on every coding task** — Your agent loads one compact core file ([`skills/mr-clean/SKILL.md`](./skills/mr-clean/SKILL.md), ~6.5 KB) covering intention-revealing names, small functions (with an anti-dogma guard against splitting already-readable code), idiomatic error handling, SOLID, boundaries, async hygiene, F.I.R.S.T. tests, and Boy Scout cleanups limited strictly to lines you already touch.
2. **GoF Design Patterns wait behind a 3-point Pattern Gate** — Before introducing any design pattern, the agent must confirm all three conditions:
   - The variation has already happened at least **twice** (rule of three).
   - Better naming and function extraction did not solve the problem.
   - It can name the specific design force the pattern resolves.

   If any condition fails, the agent writes direct code using language idioms first (closures, maps, built-in iterators) — no interface for one implementation and no factory for one type.
3. **Reference files load only when needed** — Larger guides stay out of context until triggered: [`gof-catalog.md`](./skills/mr-clean/references/gof-catalog.md) loads only after the Pattern Gate passes, [`review-checklist.md`](./skills/mr-clean/references/review-checklist.md) loads only during code reviews, and [`examples.md`](./skills/mr-clean/references/examples.md) loads only when refactor examples help. No hooks run on non-coding turns.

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

Measured across **54 isolated single-turn runs** (3 models × 3 arms × 6 tasks: refactoring, over-engineering trap, boundary/null validation, stdlib date formatting, async `AbortController` timeout, and 5-smell code review):

- **Antigravity (`agy`):** `gemini-4-neon-high` (`effort: high`) and `gemini-4-hydrogen-medium` (`effort: medium`), isolated temp `HOME`
- **Codex (`codex exec`):** `gpt-reserve` (`effort: low`), isolated temp `CODEX_HOME`

<p align="center">
  <img src="assets/benchmark.svg" width="760" alt="Mr.Clean 3-model benchmark results comparing Baseline, Mr.Clean, and Mr.Clean + Ponytail">
</p>

| Arm (54 runs total) | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 94.4% | 96.1/100 | 23.7 | 0 | 1480 | 15.3s |
| **Mr.Clean** | **100%** | **99.4/100** | 24.1 | **0** | 1935 | 18.4s |
| **Mr.Clean + Ponytail** | **100%** | **98.3/100** | **20.9** | **0** | 1822 | 17.0s |

- **100% functional pass rate across all 3 models** (`Mr.Clean` reached **100/100** quality on both `gemini-4-neon-high` and `gemini-4-hydrogen-medium`, and **98.3/100** on `gpt-reserve`).
- **Zero premature abstractions:** passed every YAGNI trap without inventing unnecessary `Strategy` or `Factory` classes.
- **Pairs cleanly with `ponytail`:** combining `Mr.Clean + Ponytail` keeps **100% pass rate** and **98.3/100 quality** while cutting average code size to **20.9 LOC** (leaner than Baseline's 23.7 LOC).

Per-model tables, per-task breakdowns, and reproduction commands: [benchmarks/results/latest.md](./benchmarks/results/latest.md) · [benchmarks/README.md](./benchmarks/README.md).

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
