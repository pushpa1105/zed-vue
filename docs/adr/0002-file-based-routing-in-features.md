# 0002 — File-based routing with feature-owned pages

**Status:** Accepted

## Context

A central `routes.ts` becomes a merge-conflict hotspot and duplicates information already in the file tree. Vue Router 5 ships file-based routing (previously `unplugin-vue-router`) with generated, typed route names and params.

## Decision

Use Vue Router's built-in file-based routing with two route folders: `src/pages` for app-level pages and `src/features/*/pages` for feature pages (the `<feature>/pages/` prefix is stripped so features choose their URLs). Page meta (layout, auth, title) is declared in the page with `definePage()`.

## Consequences

- ✅ No route registry; adding a page means creating a file. Every page is code-split automatically.
- ✅ Typed `router.push`, `RouterLink` and `useRoute('/name')`.
- ⚠️ Two features could claim the same URL. Review URL namespaces in PRs.
- ⚠️ `typed-router.d.ts` is generated on dev/build; run one of them after pulling route changes, before `typecheck`.
