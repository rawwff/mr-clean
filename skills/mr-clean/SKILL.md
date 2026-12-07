---
name: mr-clean
description: "Mr.Clean — Apply Clean Code (Robert C. Martin) and Design Patterns (GoF) to every coding task: writing new code, editing, refactoring, reviewing, or naming things. Use whenever code is produced or changed in any language. Also triggers on: 'mr-clean', 'mr.clean', 'clean code', 'refactor', 'code smell', 'design pattern', 'SOLID', 'naming', 'this function is too long', 'review my code'."
---

# Mr.Clean (mr-clean)

Code is read far more than it is written — optimize for the next reader.
Sources: Robert C. Martin, *Clean Code* (2008); Gamma/Helm/Johnson/Vlissides, *Design Patterns* (1994).

**Order of operations:** Clean Code first; Design Patterns only when Clean Code is not enough. Most bad code is missing a good name and a smaller function, not a pattern.

## Part 1 — Clean Code (always on)

- **Names (ch. 2, N5):** Intention-revealing, pronounceable, searchable, no disinformation (`accountList` only if a List), no magic numbers, no encodings (`m_`, `IShapeFactory`). Classes = noun phrase; methods = verb phrase; booleans = predicates (`isValid`, `hasNext`). Pick one word per concept (`fetch` OR `get`, not both). *Variable* name length matches scope (`i`/`j` in tiny loops, descriptive in wide scopes); private single-use functions may use longer descriptive names.
- **Functions (ch. 3):** Small, do one thing, one abstraction level, stepdown order (high-level followed by callees). 0–2 args (object if more); **no flag arguments** (`renderForSuite()` not `render(true)`); no hidden side effects; Command/Query separation; DRY. Tolerate `switch` once at a factory/dispatch boundary. *Anti-dogma guard:* don't split a readable 15–20 line linear function into tiny helpers just for line count — extract only to remove nesting, duplication, or mixed abstraction.
- **Comments (ch. 4):** Code shows *what*; comments explain *why* (non-obvious intent, warnings, constraints, actionable `TODO`, or explicit trade-off/debt markers such as `ponytail:`). Delete redundant restatements, commented-out code, and decorative banners. Replace explainable comments with well-named functions.
- **Formatting (ch. 5):** Newspaper metaphor (high-level top, details descend), related lines vertically close, declare near first use. Match the file/repo's existing style first.
- **Objects & Data (ch. 6):** *Data/Object Anti-Symmetry* — data structures + functions make adding new functions easy; objects make adding new types easy. Avoid hybrids. Law of Demeter: no train wrecks (`a.getB().getC().doThing()`). Avoid positional/parallel-array coupling — map related data by key from a single source of truth.
- **Error Handling (ch. 7):** Prefer exceptions over error codes *where idiomatic* (use `Result<T, E>` in Rust or `(val, err)` in Go). Give caller-oriented context (operation + why). Avoid passing or returning `null` — return empty collections, `Optional`, or Special Case objects. Always release acquired resources (handles, connections, browsers, listeners, timers) in `try/finally` or a disposer so error paths never leak.
- **Boundaries (ch. 8):** Wrap third-party APIs behind your own interface when vendor types would leak across multiple modules (keep a single isolated call site direct). For volatile external data (DOM scraping, unstable third-party APIs/feeds), always isolate parsing and normalization in one thin edge adapter even for a single source — keep fragile selectors/raw fields in one place, fail loudly with source + field context on schema drift, and test against saved fixtures (still no GoF hierarchy until sources ≥ 2). Use learning tests to verify unclear library behavior.
- **Tests (ch. 9):** Match the repo's existing test setup with F.I.R.S.T. tests (Fast, Independent, Repeatable, Self-validating, Timely; one concept per test). If no test suite exists, write one clean runnable check for non-trivial logic.
- **Classes & Architecture (ch. 10–12, PPP):**
  - Keep classes small by *responsibility* with high cohesion (split when cohesion drops).
  - **SOLID:** SRP, OCP, DIP (ch. 10); LSP, ISP (*PPP*).
  - **Systems (ch. 11):** Separate system construction/wiring (main, factories, DI) from runtime use.
  - **Emergence (ch. 12 — Kent Beck's 4 Rules, in order):** passes all tests → no duplication → expresses intent → minimizes classes and methods.
- **Concurrency & Async (ch. 13 + modern async):** Separate concurrency from business logic, limit shared mutable state (pass copies/immutable data), keep critical sections small, bound async work with cancellation/timeouts, never swallow background errors.
- **Boy Scout Rule:** Leave touched code cleaner (rename, extract, remove dead code) **only within lines you already touch** — never expand a small diff into an unrequested refactor.

## Part 2 — Design Patterns (on demand)

### The Pattern Gate

Indirection has a reading and performance cost (GoF p. 41); apply a pattern only when flexibility is actually needed and **all three** hold:

1. The variation has happened at least **twice already** (rule of three).
2. Naming and function extraction did not solve it.
3. You can name the specific force it resolves.

Otherwise, write direct code: no interface for one implementation, no factory for one product, no strategy for one algorithm.

### GoF Core Principles & Modern Idioms

- **3 GoF principles:** Program to an interface, not an implementation; Favor object composition over class inheritance; Encapsulate the concept that varies.
- **Language idioms first (TS, Python, Go, Rust):** Strategy/Command → first-class function or closure; Iterator → built-in generator/protocol; Decorator → higher-order function/middleware; Singleton → module scope or explicit DI.
- **Catalog:** Once the gate passes, read [references/gof-catalog.md](references/gof-catalog.md) to pick by varying aspect and check Consequences.

## Compatibility With Other Skills

- **YAGNI / minimalist skills (e.g., `ponytail`):** They govern *how little* to build; `mr-clean` governs *how cleanly* the written lines read. Never invent extra files, abstractions, or test suites beyond what the task and repo need.
- **Diff & output discipline:** Keep Boy Scout edits strictly inside touched lines. Respect any active skill's output format; state `Pattern — force` in one line **only when a pattern is actually introduced** (say nothing when none is used).
- **Comment filters:** Preserve purposeful trade-off/debt markers (such as `ponytail:` comments) as valid consequence warnings.
- **Conflict rule:** Existing repo conventions win first; when Clean Code and a pattern conflict, Clean Code wins.

## On-Demand References (load only when needed)

- **GoF 23-pattern catalog & smell lookup:** [references/gof-catalog.md](references/gof-catalog.md) (load only after the pattern gate passes)
- **Code reviews:** [references/review-checklist.md](references/review-checklist.md) (load only when reviewing code or diffs)
- **Concrete refactorings:** [references/examples.md](references/examples.md) (load only when Before → After examples help)
