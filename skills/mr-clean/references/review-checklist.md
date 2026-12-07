# Code Review Checklist

Load this file only when reviewing existing code or a diff. Keep feedback direct, specific, and proportional to the change.

## Review Order (stop early if high-impact issues dominate)

1. **Correctness & boundaries** — hidden side effects, null/undefined leaks, swallowed errors, unhandled async/timeouts, leaky third-party types, raw scraped DOM/unstable external payloads leaking past a boundary parser.
2. **Naming & abstraction** — vague names, misleading types, magic numbers, mixed abstraction levels, flag arguments.
3. **Structure & cohesion** — deep nesting (> 2 levels), functions doing multiple things, obscure conditionals, Law of Demeter train wrecks, mixed construction/wiring in business logic (Ch. 11), classes with falling cohesion.
4. **Duplication & dead weight** — copy-pasted logic, commented-out code, redundant comments that restate the code.
5. **Patterns (only if pain exists)** — flag premature abstractions (interface with 1 impl, factory for 1 type) *and* growing conditionals that have crossed the rule of three.

## Output Format

Group findings by severity. Omit empty sections. One concise bullet per finding: `file:line — issue → concrete fix`.
- **`Must Fix`:** Strictly active bugs, resource leaks, race conditions, broken trust boundaries, and accessibility regressions. Demote hypothetical defensive guards on hardcoded/static internal data to `Clean Code` / `Nits` (or omit them).
- **`Nits`:** Cap at the **top 3–5 highest-impact items**; omit low-value trivia.

```markdown
### Must Fix (bugs, side effects, broken boundaries)
- `auth.ts:42` — `checkPassword()` mutates session state (hidden side effect) → split into `isValidPassword()` and `initSession()`.

### Clean Code (naming, clarity, structure)
- `order.ts:18` — `process(order, true)` uses a flag argument → split into `processExpressOrder()` and `processStandardOrder()`.

### Over-engineering / Pattern Gate
- `mailer.ts:10` — `MailerFactory` only creates `SmtpMailer` → delete the factory and instantiate directly.

### Nits (optional, Boy Scout scale)
- `utils.ts:7` — delete commented-out legacy helper; git keeps history.
```

## Review Rules

- Never suggest a grand rewrite on a small PR; stay at Boy Scout scale unless asked for a refactor.
- Respect the repository's existing conventions before enforcing personal style.
- Never suggest making fixed constants or layouts dynamic "in case X changes later" unless that variation has already occurred (YAGNI).
- If the code is clean, say so in one line — don't invent nits.

## Domain Spot-Checks (apply only when relevant)

- **Frontend / UI:** semantic interactive elements (`<button>` over clickable `<div>`), keyboard & screen-reader labels (`aria-label` when multiple `<nav>` landmarks exist), `prefers-reduced-motion` and delta-time (`dt`) animations, unmount/listener cleanup, and avoiding colliding short global CSS class names.
- **Backend / Systems:** trust-boundary input validation, `try/finally` disposal for DB/file/network/browser handles, idempotency & transaction boundaries, bounded concurrency/timeouts, and caller-oriented errors without leaking internal details.
