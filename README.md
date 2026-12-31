<p align="center">
  <img src="assets/logo.png" width="220" alt="Mr.Clean — Clean Code and GoF Design Patterns skill for AI coding agents">
</p>

<h1 align="center">Mr.Clean</h1>

<p align="center">
  <strong>Open-source Clean Code &amp; GoF Design Patterns skill for AI coding agents</strong><br>
  <em>Lean Clean Code always on. Design Patterns strictly on demand.</em>
</p>

<p align="center">
  <a href="https://github.com/rawwff/mr-clean/actions/workflows/ci.yml"><img src="https://github.com/rawwff/mr-clean/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <img src="https://img.shields.io/badge/core-~2.4%20KB%20%C2%B7%200%20hooks-0EA5E9?style=flat-square" alt="Core ~2.4 KB, 0 hooks">
  <img src="https://img.shields.io/badge/works%20with-7%20agents%20%26%20editors-111827?style=flat-square" alt="Works with 7 agents and editors">
  <img src="https://img.shields.io/badge/license-MIT-10B981?style=flat-square" alt="MIT license">
</p>

---

Most bad code is not missing a design pattern — it is missing a good name and a smaller function. Applying a pattern to messy code just hides the mess behind an interface.

**Mr.Clean** (`mr-clean`) is a free, MIT-licensed coding skill and ruleset for **Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, and GitHub Copilot**. It keeps token overhead ultra-low (~2.4 KB core, zero lifecycle hooks) while applying *Clean Code* (Robert C. Martin) to every edit and gating *GoF Design Patterns* behind the **rule of three**.

## How Mr.Clean Works

`mr-clean` minimizes **total tokens (input + reasoning + output)** without sacrificing code craft:

1. **Fast-path & lean Clean Code (~2.4 KB core)** — Your agent loads one delta-only core file ([`skills/mr-clean/SKILL.md`](./skills/mr-clean/SKILL.md), ~2.4 KB) with a **<25 LOC fast-path** (skip SOLID/GoF deliberation on small linear tasks), zero speculative file/shell lookups when prompt context is complete, inline <20-line functions, domain-constant naming, `try/finally` resource & timer cleanup, keyed mapping over parallel arrays, thin edge parsers for volatile external data, and a terse code-first output cap (≤2 short summary lines).
2. **GoF Design Patterns wait behind a 3-point Pattern Gate** — Before introducing any design pattern, the agent must confirm all three conditions:
   - The variation has already happened at least **twice** (rule of three).
   - Better naming and function extraction did not solve the problem.
   - It can name the specific design force the pattern resolves.

   If any condition fails, the agent writes direct code using language idioms first (closures, maps, built-in iterators) — no interface for one implementation and no factory for one type.
3. **Reference files load only when needed** — [`gof-catalog.md`](./skills/mr-clean/references/gof-catalog.md) loads **only** after the Pattern Gate passes, and [`review-checklist.md`](./skills/mr-clean/references/review-checklist.md) (~1.5 KB) loads **only** during code reviews. No hooks run on non-coding turns.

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

Measured across **150 isolated single-turn runs** (3 models × 5 arms × 10 tasks: refactoring, over-engineering trap, boundary/null validation, stdlib date formatting, async `AbortController` timeout, 5-smell code review, `try/finally` resource cleanup + keyed mapping, calibrated severity code review, volatile external data edge parsers, and unconstrained-prose realistic bugfix):

- **Antigravity (`agy`):** `gemini-4-hydrogen-medium` (`effort: medium`) and `gemini-4-neon-high` (`effort: high`), isolated temp `HOME`
- **Codex (`codex exec`):** `gpt-reserve` (`effort: low`), isolated temp `CODEX_HOME`

<p align="center">
  <img src="assets/benchmark.svg" width="760" alt="Mr.Clean 3-model 5-arm benchmark results comparing Baseline, Ponytail, Mr.Clean, Mr.Clean + Ponytail, and Mr.Clean Overlay + Ponytail">
</p>

| Arm (150 runs total) | Pass | Quality | Avg LOC | Premature | Avg Input Tok | Avg Output Tok | Avg Total Tok | Avg Time |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 100% | 98/100 | 29.1 | 0 | 11804 | 1626 | 13431 | 13.4s |
| Ponytail (MIT) | 96.7% | 97/100 | 23.4 | 0 | 12763 | 1861 | 14623 | 14.8s |
| **Mr.Clean** | **100%** | **98.3/100** | **23.0** | **0** | **12029** | **1641** | **13670** | **13.1s** |
| Mr.Clean + Ponytail | 96.7% | 97.7/100 | 22.3 | 0 | 13451 | 1603 | 15054 | 12.9s |
| **Mr.Clean Overlay + Ponytail** | **100%** | **98.3/100** | **22.9** | **0** | 13084 | 1671 | 14755 | 13.5s |

- **Cheaper than Ponytail on every model tested:** `Mr.Clean` saves **953 total tokens/turn** vs `Ponytail` (**13,670** vs **14,623**) while achieving higher pass rate (**100%** vs **96.7%**), higher quality (**98.3** vs **97**), leaner code (**23.0 LOC** vs **23.4 LOC**), and faster average runtime (**13.1s** vs **14.8s**).
- **Zero reasoning bloat on high-effort models:** On `gemini-4-neon-high`, `Mr.Clean` hits **100/100 quality** with **13,496 total tokens** (vs `Ponytail` **14,856** and **97/100**) and cuts output tokens by **21%** vs v1.1.0 (`4,116 → 3,266`).
- **Even leaner & cheaper when paired via overlay:** On `gemini-4-neon-high`, `Mr.Clean Overlay + Ponytail` cuts total tokens below `Ponytail` alone (**14,687** vs **14,856**, **-3.4s** faster) while raising quality from **97 → 100/100**. Across all models, the **668 B** overlay achieves **100% pass**, **98.3/100 quality**, and **22.9 LOC** with **0 extra `read_file` overhead**.

Per-model tables, per-task breakdowns, and reproduction commands: [benchmarks/results/latest.md](./benchmarks/results/latest.md) · [benchmarks/README.md](./benchmarks/README.md).

## What's Inside

- [`skills/mr-clean/SKILL.md`](./skills/mr-clean/SKILL.md) — Always-on core (~2.4 KB, enforced `<= 2.6 KB`): `<25 LOC` fast-path, zero speculative lookups, inline `<20-line` functions, domain constants, `try/finally` resource cleanup, keyed mapping, thin edge parsers, SOLID/scaling guard, Pattern Gate, and terse output cap.
- [`skills/mr-clean/references/gof-catalog.md`](./skills/mr-clean/references/gof-catalog.md) — All 23 GoF patterns (with varying aspects & Consequences) and `smell → pattern` lookup (loaded **only** after the Pattern Gate passes).
- [`skills/mr-clean/references/review-checklist.md`](./skills/mr-clean/references/review-checklist.md) — Compact code-review triage and format (~1.5 KB, loaded **only** during reviews).
- [`skills/mr-clean/references/examples.md`](./skills/mr-clean/references/examples.md) — Human-readable Before → After examples (kept out of agent skill context to avoid extra `read_file` turns).
- [`benchmarks/arms/mr-clean-overlay.md`](./benchmarks/arms/mr-clean-overlay.md) — 668 B delta rule for pairing directly on top of `ponytail`.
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

### Pairing with `ponytail` (Ultra-Low Token Mode)

Both skills compose cleanly out of the box. If `ponytail` is already active in your `AGENTS.md` / `CLAUDE.md`, you can paste this **668 B delta overlay** (the exact `Mr.Clean Overlay + Ponytail` benchmark arm) instead of loading two full rulebooks:

```markdown
# Mr.Clean Delta (for Ponytail)

Craft within Ponytail's scope — for <25 LOC skip SOLID/GoF deliberation; if context is complete, zero file/shell lookups. On code edits: code/diff first, ≤2 short lines.
- Domain constants only; ≤4-brace flat guards; <20-line logic inline; map by key (no parallel arrays).
- No flag args, side effects, dead/commented-out code, `getB().getC()` train wrecks, or 1-impl factories.
- Contextual errors, never `null`/swallowed; `try/finally` cleanup; 1 thin edge parser for volatile data.
- Reviews: list all findings cleanly under `Must Fix` (bugs/leaks/inputs/a11y) / `Clean Code` / `Nits` (≤5); `Pattern — force` if GoF used.
```

<details>
<summary>Optional: Claude Code <code>PreToolUse</code> hook (fires only on <code>Edit</code> / <code>Write</code>)</summary>

If you want strict automatic reminders in Claude Code without burning tokens on non-coding turns, add this to your `.claude/settings.json`:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          {
            "type": "command",
            "command": "echo 'Apply mr-clean: Clean Code first, GoF patterns only if the 3-point Pattern Gate passes.'"
          }
        ]
      }
    ]
  }
}
```

</details>

## Works With Other Skills

- **Minimalist / YAGNI skills (e.g., `ponytail`):** They decide *how little* to build; `mr-clean` decides *how cleanly* those lines read.
- **Comment-hygiene filters:** Purposeful trade-off or debt markers (e.g., `ponytail:` comments) are preserved as valid consequence warnings.
- **Repo conventions & tests:** Existing project style and test frameworks always take precedence over generic defaults.

## Sources

- Robert C. Martin, *Clean Code: A Handbook of Agile Software Craftsmanship* (2008)
- Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (1994)

## Contributing & License

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [SECURITY.md](./SECURITY.md). Licensed under [MIT](./LICENSE).
