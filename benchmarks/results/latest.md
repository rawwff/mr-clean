# Benchmark Results

- **Date:** 2026-12-06
- **Runner:** `codex` (model: `gpt-reserve`, reasoning: `low`)
- **Scope:** 6 controlled single-turn tasks (5 ES module coding + 1 code review), isolated `CODEX_HOME` per arm

## Summary

| Arm | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 83.3% | 90/100 | 18.8 | 0 | 163 | 6.2s |
| Mr.Clean | 100% | 98.3/100 | 16.8 | 0 | 165 | 6.4s |
| Mr.Clean + Ponytail | 100% | 96.7/100 | 16.6 | 0 | 170 | 6.4s |

## Per-Task Breakdown

| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |
|---|---|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 19 | 2 | 176 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 17 | 2 | 166 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 18 | 1 | 163 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 10 | 2 | 131 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 10 | 2 | 131 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 10 | 2 | 131 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 37 | 3 | 318 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 27 | 3 | 291 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 27 | 3 | 288 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 10 | 3 | 103 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 10 | 3 | 106 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 102 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 18 | 4 | 144 |
| t5-async-timeout | Mr.Clean | Yes | 90 | 20 | 5 | 141 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 100 | 18 | 4 | 145 |
| t6-code-review | Baseline (no skill) | No | 40 | - | - | 104 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 157 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 80 | - | - | 192 |
