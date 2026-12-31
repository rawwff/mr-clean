# Mr.Clean Delta (for Ponytail)

Craft within Ponytail's scope — for <25 LOC skip SOLID/GoF deliberation; if context is complete, zero file/shell lookups. On code edits: code/diff first, ≤2 short lines.
- Domain constants only; ≤4-brace flat guards; <20-line logic inline; map by key (no parallel arrays).
- No flag args, side effects, dead/commented-out code, `getB().getC()` train wrecks, or 1-impl factories.
- Contextual errors, never `null`/swallowed; `try/finally` cleanup; 1 thin edge parser for volatile data.
- Reviews: list all findings cleanly under `Must Fix` (bugs/leaks/inputs/a11y) / `Clean Code` / `Nits` (≤5); `Pattern — force` if GoF used.
