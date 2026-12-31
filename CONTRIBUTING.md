# Contributing to Mr.Clean

Thank you for helping keep **Mr.Clean** sharp, practical, and token-light.

## Core Principles

1. **Clean Code first, GoF patterns on demand.** Never add pattern rules that encourage speculative abstractions.
2. **Respect the token budget.** `skills/mr-clean/SKILL.md` must stay concise (`<= 2,600` bytes), `review-checklist.md` (`<= 1,500` bytes), and `benchmarks/arms/mr-clean-overlay.md` (`<= 700` bytes). Heavy reference tables and examples belong in `skills/mr-clean/references/`.
3. **Zero-conflict design.** Changes must compose cleanly with minimalist/YAGNI skills (such as `ponytail`), comment filters, and repo-native conventions.
4. **Zero personal paths or runtime bloat.** Keep the plugin static Markdown + JSON with no required npm dependencies.

## Local Checks

Run before opening a pull request:

```bash
node scripts/validate.mjs
node --test benchmarks/score.test.mjs
```

If you modify `skills/mr-clean/SKILL.md` or any rule file, you can also re-run the benchmark suite (requires `codex` or `agy` CLI):

```bash
node benchmarks/run.mjs --runner codex --out benchmarks/results/latest.json
node benchmarks/render-chart.mjs
```
