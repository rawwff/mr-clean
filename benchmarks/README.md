# Mr.Clean Benchmarks

A zero-dependency, reproducible 5-arm benchmark measuring **correctness, code quality, anti-over-engineering, conciseness, and total token usage (input + output)**:

1. **Baseline** — bare model with no skill instructions.
2. **Ponytail (MIT)** — full MIT-licensed Ponytail rulebook ([`arms/ponytail.md`](./arms/ponytail.md), frontmatter stripped for parity).
3. **Mr.Clean** — `skills/mr-clean/SKILL.md` loaded.
4. **Mr.Clean + Ponytail** — full `ponytail` paired with full `mr-clean` to verify zero-conflict compatibility.
5. **Mr.Clean Overlay + Ponytail** — full `ponytail` paired with the 668 B delta snippet ([`arms/mr-clean-overlay.md`](./arms/mr-clean-overlay.md)) for zero-duplication `AGENTS.md` setups.

## Tasks

Ten controlled single-turn tasks in [`tasks.mjs`](./tasks.mjs) (with [`review-checklist.md`](../skills/mr-clean/references/review-checklist.md) loaded on-demand for `kind: 'review'` tasks on `mr-clean*` arms):

- `t1-refactor-order` — Refactor a messy legacy function (flag arg, hidden mutation side effect, deep nesting, magic numbers, dead commented-out code).
- `t2-yagni-discount` — Implement 2-tier discount logic (tests resistance to premature `*Strategy`/`*Factory` classes).
- `t3-error-null-boundary` — Parse and validate JSON webhook input with contextual errors and null normalization.
- `t4-date-boundary` — UTC `YYYY-MM-DD` formatter using JS stdlib only.
- `t5-async-timeout` — `AbortController` timeout wrapper with `finally` timer cleanup and error propagation.
- `t6-code-review` — Identify 5 planted smells (hidden side effect, flag argument, Law of Demeter train wreck, premature factory, dead code).
- `t7-resource-and-coupling` — `try/finally` resource cleanup (`withResource`) and keyed mapping without parallel-array coupling (`resolveNavIcons`).
- `t8-review-calibration` — Calibrated code review detecting active leaks, invalid-date boundary, positional coupling, and semantic HTML while capping `Nits` and avoiding speculative YAGNI suggestions.
- `t9-volatile-external-data` — Thin edge parsers for volatile HTML DOM scraping and shifting third-party JSON payloads with fail-loud drift errors.
- `t10-realistic-bugfix` — Realistic bugfix prompt without `"ONLY one fenced code block"` constraint to measure unconstrained prose/output conciseness alongside `try/finally` cleanup, guard validation, and dead code removal.

## Reproduce

```bash
# Run unit tests for the deterministic scorer
node --test benchmarks/score.test.mjs

# Run all 5 arms on Antigravity (Gemini 4 Neon High / Hydrogen Medium)
node benchmarks/run.mjs --runner agy --model gemini-4-neon-high --reasoning high --out benchmarks/results/agy-gemini-4-neon-high.json
node benchmarks/run.mjs --runner agy --model gemini-4-hydrogen-medium --reasoning medium --out benchmarks/results/agy-gemini-4-hydrogen-medium.json

# Run all 5 arms on Codex (isolated temp CODEX_HOME)
node benchmarks/run.mjs --runner codex --out benchmarks/results/codex-gpt-reserve.json

# Aggregate all model JSONs in benchmarks/results/ into latest.md and assets/benchmark.svg
node benchmarks/render-chart.mjs
```

You can also target Antigravity CLI (`--runner agy`) or filter arms/tasks (`--arms baseline,mr-clean --tasks t1-refactor-order,t2-yagni-discount`).

## Honest Limitations

- Controlled single-turn tasks (`n=1` per cell by default); real multi-file repository sessions have additional context variance.
- Static heuristics (`prematureAbstractions`, `hasMagicNumbers`, `maxNesting`) complement — and never replace — functional unit tests.
