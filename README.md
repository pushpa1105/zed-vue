# Zed Vue

An enterprise-grade, **feature-based** Vue 3 starter with file-based routing, typed server state, theming, i18n and a full quality toolchain — wired up, tested and documented.

```bash
pnpm install
pnpm dev          # http://localhost:5173  (mock API via MSW, sign in with demo@example.com / password123)
```

## Highlights

| Area | What you get |
| --- | --- |
| **Architecture** | Feature-sliced folders (`app` → `features` → `shared`) with lint-enforced boundaries and public APIs per feature |
| **Routing** | Vue Router 5 built-in file-based routing; pages live *inside* their feature; typed route names/params; per-page layouts and meta via `definePage()` |
| **Server state** | Pinia Colada (caching, dedupe, invalidation, optimistic updates) on top of a typed `ofetch` client with zod-validated responses |
| **Client state** | Pinia 4 setup stores with HMR |
| **Forms** | `useZodForm` — zod schemas as the single source of truth, i18n-aware errors, server-error mapping |
| **UI** | Tailwind CSS 4 + Reka UI (accessible headless primitives) in a shadcn-style `shared/ui` kit; compile-time icons (Lucide) |
| **Theming** | Light / dark / system × accent palettes via CSS variables (oklch); no flash on load |
| **i18n** | vue-i18n 11, precompiled messages (no runtime compiler), lazy-loaded locales, colocated per feature, type-safe keys, RTL |
| **API mocking** | MSW 3 — one set of handlers for dev, unit tests and E2E |
| **Testing** | Vitest 5 + Vue Test Utils + happy-dom; Playwright E2E (Chromium, Firefox, mobile) |
| **Quality** | oxlint (fast) + ESLint (`@antfu/eslint-config`, Vue rules, formatting); vue-tsc; knip; commitlint; git hooks |
| **Build** | Vite 8 (Rolldown) with long-term-cacheable vendor chunks, per-page code splitting, bundle analyzer |
| **Ops** | Validated env config, error boundary + global error reporting hook, stale-chunk recovery, Docker + nginx, GitHub Actions CI, Dependabot |

## Scripts

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Dev server with HMR, Vue DevTools and the mock API |
| `pnpm build` | Production build to `dist/` |
| `pnpm preview` | Serve the production build locally |
| `pnpm analyze` | Build + open an interactive bundle treemap |
| `pnpm typecheck` | `vue-tsc --build` |
| `pnpm lint` / `lint:fix` | oxlint, then ESLint |
| `pnpm test` / `test:run` / `test:coverage` | Vitest (watch / once / with coverage) |
| `pnpm test:e2e` / `test:e2e:ui` | Playwright against a production build |
| `pnpm knip` | Find unused files, exports and dependencies |
| `pnpm validate` | Everything CI runs: lint → typecheck → unit tests → build |
| `pnpm new:feature <name>` | Scaffold a feature (API, schema, queries, page, mocks, locales, test) |

> First E2E run: `pnpm exec playwright install`.

## Project structure

```
src/
├─ app/                  # App shell: composition root. May import anything.
│  ├─ components/        #   header, footer, error boundary, progress bar
│  ├─ layouts/           #   default / auth / blank (picked per page via route meta)
│  ├─ plugins/           #   pinia, colada, i18n, head, http wiring, error handling
│  ├─ router/            #   router instance + guards
│  └─ styles/            #   Tailwind entry + theme tokens
├─ features/             # Business features. Import each other ONLY via index.ts
│  └─ todos/
│     ├─ api/            #   typed transport (no caching)
│     ├─ components/     #   feature-private components
│     ├─ locales/        #   en.json, es.json, ar.json  → t('todos.*')
│     ├─ mocks/          #   MSW handlers (auto-registered)
│     ├─ pages/          #   routes (auto-registered): pages/todos/[id].vue → /todos/:id
│     ├─ queries/        #   Pinia Colada queries & mutations
│     ├─ schemas/        #   zod schemas = types + runtime validation
│     ├─ stores/         #   Pinia stores (client state only)
│     ├─ __tests__/
│     ├─ i18n.d.ts       #   adds the feature's message keys to the typed schema
│     └─ index.ts        #   PUBLIC API
├─ pages/                # App-level pages (home, 404)
├─ shared/               # Reusable, feature-agnostic building blocks. Imports nothing above it.
│  ├─ api/  config/  composables/  i18n/  lib/  theme/  ui/
├─ locales/              # Global messages (common, nav, errors, …)
├─ mocks/                # MSW setup (browser + node)
├─ testing/              # Test helpers (mountWithApp)
└─ types/                # Ambient types (env, route meta, i18n, generated typed-router.d.ts)
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — layers, dependency rules, data flow
- Guides
  - [Getting started](docs/guides/getting-started.md)
  - [Adding a feature](docs/guides/adding-a-feature.md)
  - [Routing & layouts](docs/guides/routing.md)
  - [State & data fetching](docs/guides/state-and-data.md)
  - [API client & mocking](docs/guides/api-and-mocking.md)
  - [Forms & validation](docs/guides/forms.md)
  - [Internationalization](docs/guides/i18n.md)
  - [Theming & UI kit](docs/guides/theming.md)
  - [Testing](docs/guides/testing.md)
  - [Performance](docs/guides/performance.md)
  - [Security](docs/guides/security.md)
  - [Deployment](docs/guides/deployment.md)
  - [Conventions](docs/guides/conventions.md)
- [Architecture Decision Records](docs/adr/README.md)
- [Contributing](CONTRIBUTING.md)

## Requirements

Node.js ≥ 22.12 (24 LTS recommended, see `.nvmrc`) and pnpm 10 (`corepack enable`).
