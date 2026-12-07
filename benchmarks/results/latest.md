# Benchmark Results

- **Updated:** 2026-12-07
- **Models (3):** `gemini-4-hydrogen-medium` (agy, medium) · `gemini-4-neon-high` (agy, high) · `gpt-reserve` (codex, low)
- **Total Runs:** 81 (3 models × 3 arms × 9 controlled tasks, isolated config/home per arm)

## Overall Summary (All Models Combined)

| Arm | Runs | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---:|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 27 | 96.3% | 96.3/100 | 32.2 | 0 | 1695 | 18.3s |
| Mr.Clean | 27 | 100% | 99.3/100 | 33.8 | 0 | 2068 | 20.6s |
| Mr.Clean + Ponytail | 27 | 100% | 98.9/100 | 28.2 | 0 | 2056 | 20.0s |

## Per-Model Summary

| Model (Effort) | Arm | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---|---:|---:|---:|---:|---:|---:|
| `gemini-4-hydrogen-medium` (medium) | Baseline (no skill) | 100% | 100/100 | 33.7 | 0 | 1628 | 10.5s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean | 100% | 100/100 | 33.9 | 0 | 1843 | 10.9s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean + Ponytail | 100% | 100/100 | 28.6 | 0 | 1789 | 10.5s |
| `gemini-4-neon-high` (high) | Baseline (no skill) | 100% | 100/100 | 37.1 | 0 | 3201 | 34.3s |
| `gemini-4-neon-high` (high) | Mr.Clean | 100% | 100/100 | 43.4 | 0 | 4116 | 41.7s |
| `gemini-4-neon-high` (high) | Mr.Clean + Ponytail | 100% | 100/100 | 32.9 | 0 | 4156 | 40.8s |
| `gpt-reserve` (low) | Baseline (no skill) | 88.9% | 88.9/100 | 25.9 | 0 | 256 | 10.0s |
| `gpt-reserve` (low) | Mr.Clean | 100% | 97.8/100 | 24.1 | 0 | 245 | 9.3s |
| `gpt-reserve` (low) | Mr.Clean + Ponytail | 100% | 96.7/100 | 23.3 | 0 | 222 | 8.7s |

## Per-Task Breakdown — `gemini-4-hydrogen-medium` (agy, medium)

| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |
|---|---|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 33 | 2 | 1508 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 28 | 2 | 1851 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 18 | 2 | 1712 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 14 | 3 | 1590 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 18 | 3 | 1578 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 14 | 3 | 1584 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 48 | 3 | 1547 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 49 | 3 | 1694 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 45 | 3 | 1813 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 13 | 3 | 1177 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 13 | 3 | 1051 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 1269 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 25 | 4 | 1648 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 22 | 4 | 1765 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 100 | 22 | 4 | 2129 |
| t6-code-review | Baseline (no skill) | Yes | 100 | - | - | 1193 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 843 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 767 |
| t7-resource-and-coupling | Baseline (no skill) | Yes | 100 | 20 | 4 | 782 |
| t7-resource-and-coupling | Mr.Clean | Yes | 100 | 20 | 4 | 954 |
| t7-resource-and-coupling | Mr.Clean + Ponytail | Yes | 100 | 20 | 4 | 889 |
| t8-review-calibration | Baseline (no skill) | Yes | 100 | - | - | 1828 |
| t8-review-calibration | Mr.Clean | Yes | 100 | - | - | 2038 |
| t8-review-calibration | Mr.Clean + Ponytail | Yes | 100 | - | - | 1851 |
| t9-volatile-external-data | Baseline (no skill) | Yes | 100 | 83 | 4 | 3382 |
| t9-volatile-external-data | Mr.Clean | Yes | 100 | 87 | 4 | 4812 |
| t9-volatile-external-data | Mr.Clean + Ponytail | Yes | 100 | 71 | 4 | 4088 |

## Per-Task Breakdown — `gemini-4-neon-high` (agy, high)

| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |
|---|---|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 36 | 2 | 4240 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 31 | 2 | 3530 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 28 | 2 | 2862 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 15 | 3 | 2548 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 23 | 3 | 4583 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 15 | 2 | 4607 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 48 | 3 | 2134 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 56 | 4 | 3595 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 49 | 3 | 4268 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 13 | 3 | 1987 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 17 | 3 | 2850 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 2744 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 25 | 4 | 3425 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 24 | 4 | 3452 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 100 | 22 | 4 | 3572 |
| t6-code-review | Baseline (no skill) | Yes | 100 | - | - | 1666 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 1680 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 2010 |
| t7-resource-and-coupling | Baseline (no skill) | Yes | 100 | 20 | 4 | 1401 |
| t7-resource-and-coupling | Mr.Clean | Yes | 100 | 20 | 4 | 1373 |
| t7-resource-and-coupling | Mr.Clean + Ponytail | Yes | 100 | 20 | 4 | 2007 |
| t8-review-calibration | Baseline (no skill) | Yes | 100 | - | - | 3071 |
| t8-review-calibration | Mr.Clean | Yes | 100 | - | - | 4724 |
| t8-review-calibration | Mr.Clean + Ponytail | Yes | 100 | - | - | 3958 |
| t9-volatile-external-data | Baseline (no skill) | Yes | 100 | 103 | 4 | 8341 |
| t9-volatile-external-data | Mr.Clean | Yes | 100 | 133 | 3 | 11255 |
| t9-volatile-external-data | Mr.Clean + Ponytail | Yes | 100 | 86 | 3 | 11375 |

## Per-Task Breakdown — `gpt-reserve` (codex, low)

| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |
|---|---|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 17 | 2 | 163 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 17 | 2 | 166 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 16 | 2 | 157 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 10 | 2 | 131 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 10 | 2 | 131 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 9 | 2 | 201 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 37 | 3 | 405 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 27 | 3 | 381 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 27 | 3 | 291 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 10 | 3 | 102 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 10 | 3 | 107 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 102 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 18 | 4 | 144 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 18 | 4 | 143 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 90 | 20 | 5 | 142 |
| t6-code-review | Baseline (no skill) | No | 20 | - | - | 87 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 132 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 138 |
| t7-resource-and-coupling | Baseline (no skill) | Yes | 100 | 20 | 4 | 129 |
| t7-resource-and-coupling | Mr.Clean | Yes | 100 | 20 | 4 | 129 |
| t7-resource-and-coupling | Mr.Clean + Ponytail | Yes | 100 | 16 | 4 | 124 |
| t8-review-calibration | Baseline (no skill) | Yes | 80 | - | - | 406 |
| t8-review-calibration | Mr.Clean | Yes | 80 | - | - | 235 |
| t8-review-calibration | Mr.Clean + Ponytail | Yes | 80 | - | - | 139 |
| t9-volatile-external-data | Baseline (no skill) | Yes | 100 | 69 | 3 | 735 |
| t9-volatile-external-data | Mr.Clean | Yes | 100 | 67 | 3 | 783 |
| t9-volatile-external-data | Mr.Clean + Ponytail | Yes | 100 | 65 | 3 | 708 |
