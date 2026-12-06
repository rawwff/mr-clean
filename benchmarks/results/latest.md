# Benchmark Results

- **Updated:** 2026-12-06
- **Models (3):** `gemini-4-hydrogen-medium` (agy, medium) · `gemini-4-neon-high` (agy, high) · `gpt-reserve` (codex, low)
- **Total Runs:** 54 (3 models × 3 arms × 6 controlled tasks, isolated config/home per arm)

## Overall Summary (All Models Combined)

| Arm | Runs | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---:|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 18 | 94.4% | 96.1/100 | 23.7 | 0 | 1480 | 15.3s |
| Mr.Clean | 18 | 100% | 99.4/100 | 24.1 | 0 | 1935 | 18.4s |
| Mr.Clean + Ponytail | 18 | 100% | 98.3/100 | 20.9 | 0 | 1822 | 17.0s |

## Per-Model Summary

| Model (Effort) | Arm | Functional Pass | Quality Score | Avg LOC | Premature Abstractions | Avg Output Tokens | Avg Time |
|---|---|---:|---:|---:|---:|---:|---:|
| `gemini-4-hydrogen-medium` (medium) | Baseline (no skill) | 100% | 100/100 | 24.8 | 0 | 1364 | 10.9s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean | 100% | 100/100 | 25 | 0 | 1720 | 12.2s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean + Ponytail | 100% | 100/100 | 22 | 0 | 1646 | 11.1s |
| `gemini-4-neon-high` (high) | Baseline (no skill) | 100% | 98.3/100 | 27.4 | 0 | 2914 | 28.8s |
| `gemini-4-neon-high` (high) | Mr.Clean | 100% | 100/100 | 30.6 | 0 | 3919 | 36.6s |
| `gemini-4-neon-high` (high) | Mr.Clean + Ponytail | 100% | 98.3/100 | 24.2 | 0 | 3650 | 33.5s |
| `gpt-reserve` (low) | Baseline (no skill) | 83.3% | 90/100 | 18.8 | 0 | 163 | 6.2s |
| `gpt-reserve` (low) | Mr.Clean | 100% | 98.3/100 | 16.8 | 0 | 165 | 6.4s |
| `gpt-reserve` (low) | Mr.Clean + Ponytail | 100% | 96.7/100 | 16.6 | 0 | 170 | 6.4s |

## Per-Task Breakdown — `gemini-4-hydrogen-medium` (agy, medium)

| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |
|---|---|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 33 | 2 | 1592 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 30 | 2 | 2510 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 20 | 2 | 1898 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 15 | 2 | 1348 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 16 | 3 | 1166 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 14 | 3 | 1923 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 41 | 3 | 1249 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 47 | 3 | 2227 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 44 | 3 | 1842 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 13 | 3 | 1135 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 13 | 3 | 1106 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 1385 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 22 | 4 | 1404 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 19 | 4 | 2143 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 100 | 22 | 4 | 1898 |
| t6-code-review | Baseline (no skill) | Yes | 100 | - | - | 1454 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 1170 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 931 |

## Per-Task Breakdown — `gemini-4-neon-high` (agy, high)

| Task | Arm | Pass | Quality | LOC | Nesting | Output Tokens |
|---|---|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 34 | 2 | 4275 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 33 | 2 | 4670 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 26 | 2 | 3604 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 15 | 3 | 3256 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 23 | 3 | 5176 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 16 | 2 | 5113 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 90 | 53 | 5 | 2399 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 59 | 3 | 3150 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 46 | 3 | 4901 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 13 | 3 | 1976 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 15 | 3 | 3167 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 2366 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 22 | 4 | 4148 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 23 | 4 | 5949 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 90 | 23 | 5 | 4513 |
| t6-code-review | Baseline (no skill) | Yes | 100 | - | - | 1431 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 1404 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 1402 |

## Per-Task Breakdown — `gpt-reserve` (codex, low)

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
