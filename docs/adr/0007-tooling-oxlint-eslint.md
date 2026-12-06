# 0007 — oxlint + ESLint, no Prettier

**Status:** Accepted

## Context

ESLint is slow on large codebases but has the richest Vue and style ecosystem. oxlint (Rust) is 50–100× faster but doesn't fully cover Vue templates or formatting. Running ESLint and Prettier together causes rule conflicts and means configuring two tools.

## Decision

- oxlint runs first for generic correctness/perf rules; `eslint-plugin-oxlint` disables the overlapping ESLint rules.
- ESLint (`@antfu/eslint-config`) handles Vue, TypeScript-specific rules, import ordering, formatting (ESLint Stylistic) and the architecture-boundary rules.
- No Prettier.

## Consequences

- ✅ Fast feedback, one formatter, autofix on save and on commit.
- ⚠️ The formatting style is ESLint Stylistic's. Teams wanting Prettier's style can enable `formatters` in the config or swap configs.
