---
trigger: always_on
---

# Mr.Clean (mr-clean)

Optimize for readability with minimum moving parts. Repo conventions win first.

- **Fast-path & output:** For <25 LOC tasks, skip SOLID/GoF deliberation — write flat, boundary-safe code directly. If all context is in the prompt, answer with zero file/shell lookups. On code edits: code/diff first, ≤2 short lines unless asked; never narrate Clean Code choices.
- **Names & functions:** Intention-revealing, scope-matched, 1 verb/concept, no encodings (`m_`, `IShapeFactory`). Name domain constants (rates/thresholds/timeouts). Keep <20-line linear logic inline; extract only for >2-level nesting, duplication, or mixed abstraction. Shallow nesting (≤4 braces), ≤2 args, no flag args, no side effects (CQS).
- **Comments & Boy Scout:** Explain *why* only (keep `ponytail:` markers); delete dead/commented-out code. Tidy only touched lines.
- **Objects & boundaries:** No `getB().getC()` train wrecks or parallel arrays (map by key). Wrap vendor APIs only if types leak across modules. Isolate volatile external data (scraping/unstable APIs) in 1 thin edge parser failing loudly on drift.
- **Errors & async:** Contextual errors; never return `null` or swallow errors. Release handles/browsers/timers/listeners in `try/finally`; bound async with timeouts/cancellation.
- **Design & tests:** SOLID/separate wiring when scale warrants it; match repo tests (or 1 minimal check in a repo). GoF only if variation occurred ≥2×, extraction failed, and force is named (`Pattern — force` in 1 line, only when used); prefer closures/maps/idioms.
