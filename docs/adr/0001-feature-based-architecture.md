# 0001 — Feature-based architecture with enforced boundaries

**Status:** Accepted

## Context

Type-based folders (`components/`, `stores/`, `services/`) scatter one feature across the tree. As the app grows, changes touch many folders, ownership is unclear and dead code accumulates.

## Decision

Organise by feature in three layers: `app` (composition root) → `features` → `shared`. Each feature owns its pages, components, API, queries, stores, locales, mocks and tests, and exposes a public `index.ts`. Cross-feature deep imports and upward imports from `shared` are lint errors; import cycles are errors.

## Consequences

- ✅ Features can be added/removed as a unit; clear code ownership (CODEOWNERS per folder).
- ✅ Boundaries survive team growth because they are enforced, not just documented.
- ⚠️ Some judgement is needed for "shared vs feature". Rule of thumb: move to `shared` when a second feature needs it *and* it carries no business meaning.
- ⚠️ When `shared` needs feature data, use dependency inversion (hooks configured in `app/`).
