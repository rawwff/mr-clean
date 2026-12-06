# Mr.Clean (`mr-clean`)

An agent skill & multi-editor plugin that applies **Clean Code** (Robert C. Martin) on every coding task and reaches for **GoF Design Patterns** only when Clean Code is not enough.

Zero lifecycle hooks, zero Node.js runtime dependencies, and ~60 lines of always-on core instructions so everyday turns stay fast and token-light.

## Why

Most bad code is not missing a design pattern — it is missing a good name and a smaller function. Applying a pattern to messy code just hides the mess behind an interface.

- **Clean Code is always on** — naming with scope rules, small functions (+ anti-dogma guard), Data/Object Anti-Symmetry, Law of Demeter, idiomatic error handling, boundaries, F.I.R.S.T. tests, SOLID, Ch. 11 separation of construction/use, Kent Beck's 4 Simple Design rules, concurrency hygiene, and scoped Boy Scout edits.
- **Design Patterns are strictly gated** — no pattern is introduced unless the variation has happened at least twice (rule of three), naming/extraction didn't solve it, and the specific force can be named.
- **Zero-conflict & token-light** — heavy references load on demand, and rules compose cleanly with YAGNI/minimalist skills (such as `ponytail`), comment filters, and existing repository conventions.

## What's Inside

- [`skills/mr-clean/SKILL.md`](./skills/mr-clean/SKILL.md) — Always-on core (~60 lines / ~6.5 KB).
- [`skills/mr-clean/references/gof-catalog.md`](./skills/mr-clean/references/gof-catalog.md) — All 23 GoF patterns (with varying aspects & Consequences) and `smell → pattern` lookup (loaded **only** after the pattern gate passes).
- [`skills/mr-clean/references/review-checklist.md`](./skills/mr-clean/references/review-checklist.md) — Structured code-review triage and output format (loaded **only** during reviews).
- [`skills/mr-clean/references/examples.md`](./skills/mr-clean/references/examples.md) — Compact Before → After micro-examples (loaded **only** when concrete illustrations help).
- **Thin editor rules** — [Cursor](./.cursor/rules/mr-clean.mdc), [Windsurf](./.windsurf/rules/mr-clean.md), [Cline](./.clinerules/mr-clean.md), and [GitHub Copilot](./.github/copilot-instructions.md).

## Installation

### Skills CLI (`npx skills`)

```bash
npx skills add rawwff/mr-clean
```

### Claude Code (Plugin Marketplace)

```text
/plugin marketplace add rawwff/mr-clean
/plugin install mr-clean@mr-clean
```

### Antigravity / Codex / `.agents` (Global or Per-Project)

Clone the repository and symlink (or copy) `skills/mr-clean` into your skills directory:

```bash
git clone https://github.com/rawwff/mr-clean.git ~/mr-clean
mkdir -p ~/.agents/skills
ln -s ~/mr-clean/skills/mr-clean ~/.agents/skills/mr-clean
```

For per-project installation, copy `skills/mr-clean/` to `.agents/skills/mr-clean` inside your project.

### Cursor / Windsurf / Cline / GitHub Copilot

Copy the matching rule file into your project root:
- **Cursor:** `.cursor/rules/mr-clean.mdc`
- **Windsurf:** `.windsurf/rules/mr-clean.md`
- **Cline:** `.clinerules/mr-clean.md`
- **GitHub Copilot:** `.github/copilot-instructions.md`

## Usage

Once installed, `mr-clean` triggers automatically when writing, editing, refactoring, or reviewing code. You can also invoke it explicitly in supported agents:

```text
/mr-clean
```

### Optional: Force Always-On in `AGENTS.md` / `CLAUDE.md`

`mr-clean` ships with **no lifecycle hooks** to save tokens on non-coding turns. If you want it strictly active on every coding task without invoking `/mr-clean`, add these two lines to your `AGENTS.md` or `CLAUDE.md`:

```markdown
Load `mr-clean` before writing, editing, refactoring, or reviewing code in any language.
Follow repo conventions first; state `Pattern — force` in one line only when a GoF pattern is actually introduced.
```

## Works With Other Skills

- **Minimalist / YAGNI skills (e.g., `ponytail`):** They decide *how little* to build; `mr-clean` decides *how cleanly* those lines read. No extra files, wrappers, or boilerplate are added unless earned.
- **Comment-hygiene filters:** Purposeful trade-off or debt markers (e.g., `ponytail:` comments) are preserved as valid consequence warnings.
- **Repo conventions & tests:** Existing project style and test frameworks always take precedence over generic defaults.

## Sources

- Robert C. Martin, *Clean Code: A Handbook of Agile Software Craftsmanship* (2008)
- Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides, *Design Patterns: Elements of Reusable Object-Oriented Software* (1994)

## License

[MIT](./LICENSE)
