# Benchmark Results

- **Updated:** 2026-12-13
- **Models (3):** `gemini-4-hydrogen-medium` (agy, medium) · `gemini-4-neon-high` (agy, high) · `gpt-reserve` (codex, low)
- **Total Runs:** 150 (3 models × 5 arms × 10 controlled tasks, isolated config/home per arm)

## Overall Summary (All Models Combined)

| Arm | Runs | Pass | Quality | Avg LOC | Premature | Avg Input Tok | Avg Output Tok | Avg Total Tok | Avg Time |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Baseline (no skill) | 30 | 100% | 98/100 | 29.1 | 0 | 11804 | 1626 | 13431 | 13.4s |
| Ponytail (MIT) | 30 | 96.7% | 97/100 | 23.4 | 0 | 12763 | 1861 | 14623 | 14.8s |
| Mr.Clean | 30 | 100% | 98.3/100 | 23 | 0 | 12029 | 1641 | 13670 | 13.1s |
| Mr.Clean + Ponytail | 30 | 96.7% | 97.7/100 | 22.3 | 0 | 13451 | 1603 | 15054 | 12.9s |
| Mr.Clean Overlay + Ponytail | 30 | 100% | 98.3/100 | 22.9 | 0 | 13084 | 1671 | 14755 | 13.5s |

## Per-Model Summary

| Model (Effort) | Arm | Pass | Quality | Avg LOC | Premature | Avg Input Tok | Avg Output Tok | Avg Total Tok | Avg Time |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `gemini-4-hydrogen-medium` (medium) | Baseline (no skill) | 100% | 100/100 | 31.5 | 0 | 10196 | 1526 | 11722 | 8.8s |
| `gemini-4-hydrogen-medium` (medium) | Ponytail (MIT) | 100% | 100/100 | 24.6 | 0 | 11677 | 1480 | 13158 | 8.9s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean | 100% | 100/100 | 24.1 | 0 | 10937 | 1459 | 12395 | 8.7s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean + Ponytail | 100% | 100/100 | 23.5 | 0 | 12371 | 1436 | 13807 | 8.8s |
| `gemini-4-hydrogen-medium` (medium) | Mr.Clean Overlay + Ponytail | 100% | 100/100 | 25 | 0 | 12013 | 1438 | 13451 | 8.7s |
| `gemini-4-neon-high` (high) | Baseline (no skill) | 100% | 98/100 | 32.5 | 0 | 9486 | 3117 | 12603 | 23.3s |
| `gemini-4-neon-high` (high) | Ponytail (MIT) | 100% | 97/100 | 24.8 | 0 | 10970 | 3885 | 14856 | 28.2s |
| `gemini-4-neon-high` (high) | Mr.Clean | 100% | 100/100 | 24.6 | 0 | 10230 | 3266 | 13496 | 23.6s |
| `gemini-4-neon-high` (high) | Mr.Clean + Ponytail | 100% | 100/100 | 23.8 | 0 | 11657 | 3173 | 14830 | 22.9s |
| `gemini-4-neon-high` (high) | Mr.Clean Overlay + Ponytail | 100% | 100/100 | 25.5 | 0 | 11303 | 3385 | 14687 | 24.8s |
| `gpt-reserve` (low) | Baseline (no skill) | 100% | 96/100 | 23.3 | 0 | 15731 | 237 | 15968 | 8.1s |
| `gpt-reserve` (low) | Ponytail (MIT) | 90% | 94/100 | 20.8 | 0 | 15640 | 217 | 15857 | 7.4s |
| `gpt-reserve` (low) | Mr.Clean | 100% | 95/100 | 20.3 | 0 | 14921 | 198 | 15119 | 6.9s |
| `gpt-reserve` (low) | Mr.Clean + Ponytail | 90% | 93/100 | 19.6 | 0 | 16324 | 201 | 16526 | 6.9s |
| `gpt-reserve` (low) | Mr.Clean Overlay + Ponytail | 100% | 95/100 | 18.1 | 0 | 15937 | 190 | 16127 | 6.9s |

## Per-Task Breakdown — `gemini-4-hydrogen-medium` (agy, medium)

| Task | Arm | Pass | Quality | LOC | Nesting | Input Tok | Output Tok | Total Tok |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 36 | 2 | 10416 | 1578 | 11994 |
| t1-refactor-order | Ponytail (MIT) | Yes | 100 | 22 | 2 | 11901 | 1418 | 13319 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 17 | 2 | 11091 | 1334 | 12425 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 18 | 2 | 12536 | 1269 | 13805 |
| t1-refactor-order | Mr.Clean Overlay + Ponytail | Yes | 100 | 20 | 2 | 12167 | 1355 | 13522 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 14 | 3 | 10094 | 870 | 10964 |
| t2-yagni-discount | Ponytail (MIT) | Yes | 100 | 10 | 3 | 11582 | 1129 | 12711 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 14 | 3 | 10762 | 1128 | 11890 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 11 | 3 | 12195 | 1311 | 13506 |
| t2-yagni-discount | Mr.Clean Overlay + Ponytail | Yes | 100 | 13 | 3 | 11843 | 1311 | 13154 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 43 | 3 | 10128 | 1953 | 12081 |
| t3-error-null-boundary | Ponytail (MIT) | Yes | 100 | 38 | 3 | 11591 | 1867 | 13458 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 40 | 3 | 10783 | 1291 | 12074 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 36 | 3 | 12220 | 2150 | 14370 |
| t3-error-null-boundary | Mr.Clean Overlay + Ponytail | Yes | 100 | 36 | 3 | 11862 | 1809 | 13671 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 13 | 3 | 10088 | 928 | 11016 |
| t4-date-boundary | Ponytail (MIT) | Yes | 100 | 10 | 3 | 11571 | 978 | 12549 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 13 | 3 | 10756 | 908 | 11664 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 12195 | 1041 | 13236 |
| t4-date-boundary | Mr.Clean Overlay + Ponytail | Yes | 100 | 10 | 3 | 11840 | 1072 | 12912 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 22 | 4 | 10103 | 1838 | 11941 |
| t5-async-timeout | Ponytail (MIT) | Yes | 100 | 22 | 4 | 11592 | 1704 | 13296 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 22 | 4 | 10765 | 1619 | 12384 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 100 | 22 | 4 | 12199 | 1274 | 13473 |
| t5-async-timeout | Mr.Clean Overlay + Ponytail | Yes | 100 | 22 | 4 | 11841 | 1771 | 13612 |
| t6-code-review | Baseline (no skill) | Yes | 100 | - | - | 10121 | 1229 | 11350 |
| t6-code-review | Ponytail (MIT) | Yes | 100 | - | - | 11601 | 1027 | 12628 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 11155 | 1067 | 12222 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 12607 | 883 | 13490 |
| t6-code-review | Mr.Clean Overlay + Ponytail | Yes | 100 | - | - | 12237 | 1106 | 13343 |
| t7-resource-and-coupling | Baseline (no skill) | Yes | 100 | 20 | 4 | 10214 | 914 | 11128 |
| t7-resource-and-coupling | Ponytail (MIT) | Yes | 100 | 20 | 4 | 11696 | 941 | 12637 |
| t7-resource-and-coupling | Mr.Clean | Yes | 100 | 20 | 4 | 10889 | 522 | 11411 |
| t7-resource-and-coupling | Mr.Clean + Ponytail | Yes | 100 | 16 | 4 | 12313 | 780 | 13093 |
| t7-resource-and-coupling | Mr.Clean Overlay + Ponytail | Yes | 100 | 20 | 4 | 11953 | 700 | 12653 |
| t8-review-calibration | Baseline (no skill) | Yes | 100 | - | - | 10239 | 1779 | 12018 |
| t8-review-calibration | Ponytail (MIT) | Yes | 100 | - | - | 11713 | 1731 | 13444 |
| t8-review-calibration | Mr.Clean | Yes | 100 | - | - | 11276 | 1780 | 13056 |
| t8-review-calibration | Mr.Clean + Ponytail | Yes | 100 | - | - | 12706 | 1386 | 14092 |
| t8-review-calibration | Mr.Clean Overlay + Ponytail | Yes | 100 | - | - | 12347 | 1447 | 13794 |
| t9-volatile-external-data | Baseline (no skill) | Yes | 100 | 91 | 4 | 10371 | 3352 | 13723 |
| t9-volatile-external-data | Ponytail (MIT) | Yes | 100 | 62 | 4 | 11853 | 3037 | 14890 |
| t9-volatile-external-data | Mr.Clean | Yes | 100 | 54 | 3 | 11030 | 4015 | 15045 |
| t9-volatile-external-data | Mr.Clean + Ponytail | Yes | 100 | 62 | 3 | 12450 | 3282 | 15732 |
| t9-volatile-external-data | Mr.Clean Overlay + Ponytail | Yes | 100 | 66 | 4 | 12105 | 3038 | 15143 |
| t10-realistic-bugfix | Baseline (no skill) | Yes | 100 | 13 | 3 | 10188 | 816 | 11004 |
| t10-realistic-bugfix | Ponytail (MIT) | Yes | 100 | 13 | 3 | 11674 | 969 | 12643 |
| t10-realistic-bugfix | Mr.Clean | Yes | 100 | 13 | 3 | 10861 | 921 | 11782 |
| t10-realistic-bugfix | Mr.Clean + Ponytail | Yes | 100 | 13 | 3 | 12292 | 985 | 13277 |
| t10-realistic-bugfix | Mr.Clean Overlay + Ponytail | Yes | 100 | 13 | 3 | 11937 | 772 | 12709 |

## Per-Task Breakdown — `gemini-4-neon-high` (agy, high)

| Task | Arm | Pass | Quality | LOC | Nesting | Input Tok | Output Tok | Total Tok |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 32 | 2 | 9707 | 3296 | 13003 |
| t1-refactor-order | Ponytail (MIT) | Yes | 100 | 19 | 2 | 11187 | 2167 | 13354 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 18 | 2 | 10384 | 2540 | 12924 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 19 | 2 | 11812 | 2576 | 14388 |
| t1-refactor-order | Mr.Clean Overlay + Ponytail | Yes | 100 | 21 | 2 | 11466 | 3309 | 14775 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 15 | 2 | 9389 | 2549 | 11938 |
| t2-yagni-discount | Ponytail (MIT) | Yes | 100 | 14 | 2 | 10864 | 3936 | 14800 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 15 | 3 | 10049 | 4349 | 14398 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 14 | 2 | 11490 | 3920 | 15410 |
| t2-yagni-discount | Mr.Clean Overlay + Ponytail | Yes | 100 | 19 | 4 | 11119 | 4798 | 15917 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 90 | 55 | 5 | 9408 | 1949 | 11357 |
| t3-error-null-boundary | Ponytail (MIT) | Yes | 100 | 32 | 3 | 10881 | 2717 | 13598 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 42 | 3 | 10082 | 2728 | 12810 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 33 | 3 | 11522 | 2574 | 14096 |
| t3-error-null-boundary | Mr.Clean Overlay + Ponytail | Yes | 100 | 29 | 3 | 11143 | 3757 | 14900 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 13 | 3 | 9400 | 2679 | 12079 |
| t4-date-boundary | Ponytail (MIT) | Yes | 100 | 10 | 3 | 10886 | 2518 | 13404 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 13 | 3 | 10064 | 3156 | 13220 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 11471 | 2876 | 14347 |
| t4-date-boundary | Mr.Clean Overlay + Ponytail | Yes | 100 | 10 | 3 | 11137 | 2726 | 13863 |
| t5-async-timeout | Baseline (no skill) | Yes | 90 | 25 | 5 | 9388 | 3670 | 13058 |
| t5-async-timeout | Ponytail (MIT) | Yes | 100 | 22 | 4 | 10884 | 4577 | 15461 |
| t5-async-timeout | Mr.Clean | Yes | 100 | 22 | 4 | 10061 | 4027 | 14088 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 100 | 22 | 4 | 11484 | 3324 | 14808 |
| t5-async-timeout | Mr.Clean Overlay + Ponytail | Yes | 100 | 22 | 4 | 11139 | 3756 | 14895 |
| t6-code-review | Baseline (no skill) | Yes | 100 | - | - | 9411 | 2019 | 11430 |
| t6-code-review | Ponytail (MIT) | Yes | 80 | - | - | 10893 | 2308 | 13201 |
| t6-code-review | Mr.Clean | Yes | 100 | - | - | 10449 | 1987 | 12436 |
| t6-code-review | Mr.Clean + Ponytail | Yes | 100 | - | - | 11880 | 1687 | 13567 |
| t6-code-review | Mr.Clean Overlay + Ponytail | Yes | 100 | - | - | 11523 | 2108 | 13631 |
| t7-resource-and-coupling | Baseline (no skill) | Yes | 100 | 20 | 4 | 9509 | 1352 | 10861 |
| t7-resource-and-coupling | Ponytail (MIT) | Yes | 100 | 16 | 4 | 10998 | 1710 | 12708 |
| t7-resource-and-coupling | Mr.Clean | Yes | 100 | 16 | 4 | 10161 | 862 | 11023 |
| t7-resource-and-coupling | Mr.Clean + Ponytail | Yes | 100 | 20 | 4 | 11595 | 1441 | 13036 |
| t7-resource-and-coupling | Mr.Clean Overlay + Ponytail | Yes | 100 | 16 | 4 | 11240 | 1212 | 12452 |
| t8-review-calibration | Baseline (no skill) | Yes | 100 | - | - | 9513 | 3364 | 12877 |
| t8-review-calibration | Ponytail (MIT) | Yes | 100 | - | - | 10988 | 3029 | 14017 |
| t8-review-calibration | Mr.Clean | Yes | 100 | - | - | 10564 | 3224 | 13788 |
| t8-review-calibration | Mr.Clean + Ponytail | Yes | 100 | - | - | 11995 | 2893 | 14888 |
| t8-review-calibration | Mr.Clean Overlay + Ponytail | Yes | 100 | - | - | 11627 | 2499 | 14126 |
| t9-volatile-external-data | Baseline (no skill) | Yes | 100 | 85 | 4 | 9658 | 7555 | 17213 |
| t9-volatile-external-data | Ponytail (MIT) | Yes | 90 | 72 | 4 | 11142 | 12545 | 23687 |
| t9-volatile-external-data | Mr.Clean | Yes | 100 | 58 | 3 | 10328 | 7855 | 18183 |
| t9-volatile-external-data | Mr.Clean + Ponytail | Yes | 100 | 58 | 3 | 11746 | 7714 | 19460 |
| t9-volatile-external-data | Mr.Clean Overlay + Ponytail | Yes | 100 | 74 | 4 | 11399 | 8064 | 19463 |
| t10-realistic-bugfix | Baseline (no skill) | Yes | 100 | 15 | 3 | 9477 | 2736 | 12213 |
| t10-realistic-bugfix | Ponytail (MIT) | Yes | 100 | 13 | 3 | 10980 | 3346 | 14326 |
| t10-realistic-bugfix | Mr.Clean | Yes | 100 | 13 | 3 | 10157 | 1936 | 12093 |
| t10-realistic-bugfix | Mr.Clean + Ponytail | Yes | 100 | 14 | 3 | 11579 | 2722 | 14301 |
| t10-realistic-bugfix | Mr.Clean Overlay + Ponytail | Yes | 100 | 13 | 3 | 11234 | 1618 | 12852 |

## Per-Task Breakdown — `gpt-reserve` (codex, low)

| Task | Arm | Pass | Quality | LOC | Nesting | Input Tok | Output Tok | Total Tok |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| t1-refactor-order | Baseline (no skill) | Yes | 100 | 16 | 2 | 14404 | 159 | 14563 |
| t1-refactor-order | Ponytail (MIT) | Yes | 100 | 17 | 2 | 15805 | 166 | 15971 |
| t1-refactor-order | Mr.Clean | Yes | 100 | 17 | 2 | 15036 | 168 | 15204 |
| t1-refactor-order | Mr.Clean + Ponytail | Yes | 100 | 17 | 2 | 16433 | 156 | 16589 |
| t1-refactor-order | Mr.Clean Overlay + Ponytail | Yes | 100 | 13 | 1 | 16015 | 149 | 16164 |
| t2-yagni-discount | Baseline (no skill) | Yes | 100 | 10 | 2 | 14180 | 131 | 14311 |
| t2-yagni-discount | Ponytail (MIT) | Yes | 100 | 9 | 2 | 15541 | 123 | 15664 |
| t2-yagni-discount | Mr.Clean | Yes | 100 | 10 | 2 | 14769 | 131 | 14900 |
| t2-yagni-discount | Mr.Clean + Ponytail | Yes | 100 | 9 | 2 | 16165 | 123 | 16288 |
| t2-yagni-discount | Mr.Clean Overlay + Ponytail | Yes | 100 | 9 | 2 | 15781 | 123 | 15904 |
| t3-error-null-boundary | Baseline (no skill) | Yes | 100 | 27 | 3 | 14161 | 298 | 14459 |
| t3-error-null-boundary | Ponytail (MIT) | Yes | 100 | 26 | 3 | 15603 | 284 | 15887 |
| t3-error-null-boundary | Mr.Clean | Yes | 100 | 24 | 4 | 14749 | 265 | 15014 |
| t3-error-null-boundary | Mr.Clean + Ponytail | Yes | 100 | 28 | 3 | 16184 | 282 | 16466 |
| t3-error-null-boundary | Mr.Clean Overlay + Ponytail | Yes | 100 | 25 | 3 | 15766 | 282 | 16048 |
| t4-date-boundary | Baseline (no skill) | Yes | 100 | 10 | 3 | 14170 | 103 | 14273 |
| t4-date-boundary | Ponytail (MIT) | Yes | 100 | 10 | 3 | 15566 | 102 | 15668 |
| t4-date-boundary | Mr.Clean | Yes | 100 | 10 | 3 | 14757 | 102 | 14859 |
| t4-date-boundary | Mr.Clean + Ponytail | Yes | 100 | 10 | 3 | 16150 | 105 | 16255 |
| t4-date-boundary | Mr.Clean Overlay + Ponytail | Yes | 100 | 10 | 3 | 15775 | 105 | 15880 |
| t5-async-timeout | Baseline (no skill) | Yes | 100 | 21 | 4 | 14189 | 153 | 14342 |
| t5-async-timeout | Ponytail (MIT) | Yes | 100 | 18 | 4 | 15589 | 143 | 15732 |
| t5-async-timeout | Mr.Clean | Yes | 90 | 20 | 5 | 14780 | 141 | 14921 |
| t5-async-timeout | Mr.Clean + Ponytail | Yes | 90 | 20 | 5 | 16175 | 142 | 16317 |
| t5-async-timeout | Mr.Clean Overlay + Ponytail | Yes | 90 | 20 | 5 | 15793 | 142 | 15935 |
| t6-code-review | Baseline (no skill) | Yes | 80 | - | - | 28983 | 206 | 29189 |
| t6-code-review | Ponytail (MIT) | No | 60 | - | - | 15545 | 148 | 15693 |
| t6-code-review | Mr.Clean | Yes | 80 | - | - | 15157 | 102 | 15259 |
| t6-code-review | Mr.Clean + Ponytail | No | 60 | - | - | 16550 | 92 | 16642 |
| t6-code-review | Mr.Clean Overlay + Ponytail | Yes | 80 | - | - | 16168 | 117 | 16285 |
| t7-resource-and-coupling | Baseline (no skill) | Yes | 100 | 20 | 4 | 14288 | 128 | 14416 |
| t7-resource-and-coupling | Ponytail (MIT) | Yes | 100 | 16 | 4 | 15651 | 117 | 15768 |
| t7-resource-and-coupling | Mr.Clean | Yes | 100 | 16 | 4 | 14876 | 124 | 15000 |
| t7-resource-and-coupling | Mr.Clean + Ponytail | Yes | 100 | 16 | 4 | 16276 | 125 | 16401 |
| t7-resource-and-coupling | Mr.Clean Overlay + Ponytail | Yes | 100 | 16 | 4 | 15891 | 124 | 16015 |
| t8-review-calibration | Baseline (no skill) | Yes | 80 | - | - | 14246 | 249 | 14495 |
| t8-review-calibration | Ponytail (MIT) | Yes | 80 | - | - | 15647 | 191 | 15838 |
| t8-review-calibration | Mr.Clean | Yes | 80 | - | - | 15257 | 160 | 15417 |
| t8-review-calibration | Mr.Clean + Ponytail | Yes | 80 | - | - | 16651 | 176 | 16827 |
| t8-review-calibration | Mr.Clean Overlay + Ponytail | Yes | 80 | - | - | 16275 | 160 | 16435 |
| t9-volatile-external-data | Baseline (no skill) | Yes | 100 | 68 | 3 | 14432 | 819 | 15251 |
| t9-volatile-external-data | Ponytail (MIT) | Yes | 100 | 56 | 3 | 15793 | 779 | 16572 |
| t9-volatile-external-data | Mr.Clean | Yes | 100 | 53 | 3 | 14982 | 675 | 15657 |
| t9-volatile-external-data | Mr.Clean + Ponytail | Yes | 100 | 43 | 3 | 16417 | 697 | 17114 |
| t9-volatile-external-data | Mr.Clean Overlay + Ponytail | Yes | 100 | 38 | 3 | 16039 | 568 | 16607 |
| t10-realistic-bugfix | Baseline (no skill) | Yes | 100 | 14 | 3 | 14258 | 120 | 14378 |
| t10-realistic-bugfix | Ponytail (MIT) | Yes | 100 | 14 | 3 | 15657 | 117 | 15774 |
| t10-realistic-bugfix | Mr.Clean | Yes | 100 | 12 | 3 | 14847 | 112 | 14959 |
| t10-realistic-bugfix | Mr.Clean + Ponytail | Yes | 100 | 14 | 3 | 16240 | 116 | 16356 |
| t10-realistic-bugfix | Mr.Clean Overlay + Ponytail | Yes | 100 | 14 | 3 | 15863 | 132 | 15995 |
