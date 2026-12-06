# 0005 — Runtime validation with zod at the network boundary

**Status:** Accepted

## Context

TypeScript types for API responses are promises the backend may break. A silent contract change causes errors far from their cause.

## Decision

Every response passes through a zod schema in `request(schema, url)`. Types are inferred from schemas (`z.infer`). Forms reuse zod schemas via `useZodForm`. Env vars are validated with zod at startup.

## Consequences

- ✅ One source of truth for types and validation; contract breaks fail loudly with `INVALID_RESPONSE`.
- ✅ Transformations happen at the edge (ISO strings → `Date`).
- ⚠️ zod costs ~21 kB brotli; `zod/mini` is an option if size becomes critical.
