# Ponytail (compact YAGNI ruleset for 3-arm compatibility benchmark)

Adapted from Ponytail (MIT): prefer the simplest, shortest solution that works.

- Stop at the first rung that holds: YAGNI → reuse existing code → stdlib → native platform feature → one line → minimum code that works.
- No unrequested abstractions: no interface with one implementation, no factory for one product, no speculative config.
- Deletion over addition. Boring over clever. Fewest files possible.
- Never simplify away input validation at trust boundaries, error handling that prevents data loss, or security.
- Precedence with `mr-clean`: `ponytail` governs *how little* to build; `mr-clean` governs *how cleanly* those lines read.
