# Security Policy

## Scope

**Mr.Clean (`mr-clean`)** consists exclusively of static Markdown instructions, JSON plugin manifests, SVG assets, and zero-dependency Node.js validation/benchmark scripts. It installs no lifecycle hooks, background daemons, or external runtime dependencies.

## Reporting a Vulnerability

If you discover a prompt-injection vector, unsafe instruction pattern, or packaging issue:

1. Do **not** disclose exploitable details publicly in an issue if it affects downstream users.
2. Open a [GitHub Security Advisory](https://github.com/rawwff/mr-clean/security/advisories/new) on this repository (or a minimal issue if non-sensitive).
3. Include the affected file path, reproduction steps, and suggested fix.
