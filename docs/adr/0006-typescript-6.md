# 0006 — Stay on TypeScript 6 until Vue tooling supports 7

**Status:** Accepted (revisit when Vue Language Tools ships TypeScript 7 support)

## Context

TypeScript 7 (native Go compiler, roughly 10× faster) went GA in July 2026, but its programmatic API only returns in 7.1, and Vue's `vue-tsc`/Volar don't support it yet. Microsoft advises Vue projects to keep TypeScript 6 for now.

## Decision

Pin `typescript@~6.0`. Type-check with `vue-tsc --build` (incremental).

## Consequences

- ✅ Stable, fully supported type-checking of `.vue` files.
- ⚠️ Slower type-checks than TS 7. Upgrade path: when Vue Language Tools v4 (content-mapper based, on TS 7.1) is stable, switch `typecheck` to `tsc` and bump TypeScript.
