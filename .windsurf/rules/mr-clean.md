# Mr.Clean (mr-clean)

Clean Code first; Design Patterns only when Clean Code is not enough.

- **Names:** Intention-revealing, searchable, no encodings (`m_`, `IShapeFactory`), one word per concept. Variable length matches scope (`i`/`j` in tiny loops; descriptive in wide scopes).
- **Functions:** Small, one thing, one abstraction level, 0–2 args, no flag args, no side effects, CQS, DRY. *Anti-dogma:* don't split a readable 15–20 line linear function just for line count.
- **Comments & Style:** Code shows *what*; comments explain *why* (keep explicit debt/trade-off markers like `ponytail:`). Match repo style first.
- **Objects, Data & Boundaries:** Data structures + functions ease new operations; objects ease new types. Avoid hybrids and Law of Demeter train wrecks. Avoid positional/parallel-array coupling — map related data by key. Wrap third-party APIs only when vendor types leak across multiple modules. Isolate volatile external data (scraping/unstable APIs) in one thin edge parser that normalizes, fails loudly on drift, and is tested with fixtures.
- **Errors & Concurrency:** Idiomatic error handling (`Result`/`(val, err)`/exceptions); avoid `null`. Release acquired resources (handles, browsers, listeners, timers) in `try/finally` or a disposer. Separate concurrency from business logic, bound async work with timeouts/cancellation, never swallow errors.
- **Architecture & Tests:** High cohesion, SOLID, separate construction from use, Kent Beck's 4 Simple Design rules. Match repo test framework with F.I.R.S.T. tests (or 1 runnable check if none exists).
- **Boy Scout & YAGNI:** Tidy only lines you already touch. Apply a GoF pattern only if the variation occurred ≥ 2×, naming/extraction failed, and you name the force (`Pattern — force` in 1 line, only when used). Prefer language idioms (closures, generators, HOFs) over forced OOP.
