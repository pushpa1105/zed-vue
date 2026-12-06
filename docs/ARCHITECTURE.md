# Architecture

## Goals

1. **Scale by feature, not by file type.** Everything a feature needs (pages, components, API calls, state, translations, mocks, tests) lives in one folder. Adding or deleting a feature touches one folder plus, at most, the navigation.
2. **Explicit boundaries.** Features communicate through small public APIs. Lint rules enforce it, so the architecture survives team growth.
3. **Types end-to-end.** Route names and params, i18n keys, API responses and env vars are all type-checked; API responses are also validated at runtime.
4. **Fast by default.** Per-page code splitting, precompiled i18n, compile-time icons, Rust-based tooling (Rolldown, oxlint).

## Layers

```
┌──────────────────────────────────────────────────────────────┐
│ app/      composition root: plugins, router, layouts, shell  │  may import everything
├──────────────────────────────────────────────────────────────┤
│ pages/    app-level routes (home, 404)                       │  features (public API), shared
├──────────────────────────────────────────────────────────────┤
│ features/ auth · todos · dashboard · preferences · …         │  other features' index.ts, shared
├──────────────────────────────────────────────────────────────┤
│ shared/   api · config · composables · i18n · lib · theme · ui│  third-party libraries only
└──────────────────────────────────────────────────────────────┘
```

### Dependency rules

| From → To | `shared` | `features/x` (index.ts) | `features/x/*` (internals) | `app` |
| --- | :-: | :-: | :-: | :-: |
| `shared` | ✅ | ❌ | ❌ | ❌ |
| `features/y` | ✅ | ✅ | ❌ | ❌ |
| `pages` | ✅ | ✅ | ❌ | ❌ |
| `app` | ✅ | ✅ | ❌ | ✅ |

Enforced by `no-restricted-imports` in [eslint.config.js](../eslint.config.js) and `import/no-cycle` in oxlint.
Inside a feature, use **relative** imports (`../api/todos.api`); across features use `@/features/<name>`.

> **When `shared` needs something from a feature** (e.g. the HTTP client needs the auth token), invert the dependency: `shared` exposes a hook (`configureHttp({ getToken })`) and `app/plugins/http.ts` wires the feature in. See [src/shared/api/http.ts](../src/shared/api/http.ts).

## Anatomy of a feature

| Folder | Contains | Notes |
| --- | --- | --- |
| `schemas/` | zod schemas + inferred types | Single source of truth for data shapes |
| `api/` | `xxxApi` objects calling `request(schema, url)` | No caching, no UI |
| `queries/` | `defineQueryOptions`, `useXxxMutation` | Cache keys, invalidation, optimistic updates |
| `stores/` | Pinia stores | **Client** state only (session, UI prefs, wizards) |
| `components/` | Feature-private components | Not exported unless needed elsewhere |
| `pages/` | Route components | Auto-registered; path = file path below `pages/` |
| `locales/` | `<locale>.json` | Auto-namespaced under the feature name |
| `mocks/` | `*.handlers.ts` (default export: handlers[]) | Auto-registered with MSW |
| `__tests__/` | Vitest specs | |
| `i18n.d.ts` | Augments `DefineLocaleMessage` | Gives typed keys for the namespace |
| `index.ts` | Public API | The only importable entry point for others |

Not every feature needs every folder — `pnpm new:feature` creates the common ones.

## Runtime flow

```
main.ts
 ├─ (dev/e2e) start MSW worker              src/mocks/browser.ts
 ├─ createApp(App) + installPlugins          src/app/plugins/index.ts
 │    pinia → colada → i18n → head → http hooks → error handlers → router
 ├─ setLocale(detectLocale())               lazy-load messages before first paint
 ├─ router.isReady()                        guards: ensureUser(), requiresAuth/guestOnly
 └─ mount
App.vue
 ├─ <NavigationProgress>
 ├─ <component :is="layouts[route.meta.layout]">
 │    └─ <RouterView> → <AppErrorBoundary> → page
 └─ <Toaster>
```

### Data flow for a page

```
page.vue ──useQuery(todoListQuery(filter))──► Pinia Colada cache ──miss/stale──► todosApi.list()
                                                    ▲                                  │
          useUpdateTodo() ── optimistic setQueriesData ┘          request(schema, url) │
                                                                  ofetch + auth header │
                                                                  zod parse ◄──────────┘
                                                                  errors → ApiError
```

## Key decisions

See [docs/adr](adr/README.md). Short version:

- File-based routing with feature-owned pages ([ADR-0002](adr/0002-file-based-routing-in-features.md))
- Server state ≠ client state: Pinia Colada vs Pinia ([ADR-0003](adr/0003-server-state-with-pinia-colada.md))
- Composition API only, explicit imports, no auto-import magic ([ADR-0004](adr/0004-composition-api-and-explicit-imports.md))
- zod at the network boundary ([ADR-0005](adr/0005-runtime-validation-with-zod.md))
- TypeScript 6 until Vue tooling supports TS 7 ([ADR-0006](adr/0006-typescript-6.md))
