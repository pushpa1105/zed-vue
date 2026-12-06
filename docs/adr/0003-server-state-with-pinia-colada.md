# 0003 — Pinia Colada for server state, Pinia for client state

**Status:** Accepted

## Context

Most "state" in business apps is a cache of server data. Managing it in stores leads to hand-written loading flags, stale data, duplicate requests and missing invalidation.

## Decision

Use **Pinia Colada** (the official Pinia data-fetching layer) for all server state: declarative queries with hierarchical keys, deduplication, stale-time caching, invalidation and optimistic updates. Use **Pinia** setup stores only for client state (session, preferences, UI). TanStack Query was considered: comparable features, but Colada is smaller, Vue-native and integrates with Pinia DevTools.

## Consequences

- ✅ Consistent loading/error handling and caching with little code.
- ✅ Logout clears all cached data in one place.
- ⚠️ The team must learn key design and invalidation patterns (see the state & data guide).
