# Getting started

## Prerequisites

- Node.js ≥ 22.12 (24 LTS recommended — `nvm use` reads `.nvmrc`)
- pnpm 10: `corepack enable`

## Install & run

```bash
pnpm install          # also installs git hooks (simple-git-hooks)
pnpm dev
```

Open http://localhost:5173 and sign in with **demo@example.com / password123**. All API calls are served by MSW from `src/features/*/mocks`.

## Connecting a real backend

1. Create `.env.development.local` (git-ignored):
   ```bash
   VITE_ENABLE_MOCKS=false
   VITE_API_PROXY_TARGET=http://localhost:8080
   ```
2. Requests to `/api/*` are proxied to the target by Vite (no CORS needed in dev).
3. In production set `VITE_API_BASE_URL` to the API origin, or keep `/api` and reverse-proxy it (see [deployment](deployment.md)).

## Environment variables

Defined in `.env` (defaults), `.env.<mode>` and `.env.*.local` (personal, ignored). See `.env.example`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_APP_NAME` | `Zed Vue` | Display name / document title |
| `VITE_API_BASE_URL` | `/api` | Base URL for the HTTP client |
| `VITE_ENABLE_MOCKS` | `false` (`true` in dev/e2e) | Start MSW in the browser |
| `VITE_BASE_URL` | `/` | Public path if served from a sub-folder |
| `VITE_API_PROXY_TARGET` | – | Dev-only proxy target for `/api` |
| `VITE_DEVTOOLS` | – | Set `false` to disable the Vue DevTools plugin |

Every variable is validated at startup in [src/shared/config/env.ts](../../src/shared/config/env.ts). To add one: add it there, in `src/types/env.d.ts`, and in `.env.example`. **Never put secrets in `VITE_*` variables** — they're embedded in the public bundle.

## Editor setup (VS Code)

Accept the recommended extensions (`.vscode/extensions.json`): Vue - Official, ESLint, Oxc, Tailwind CSS IntelliSense, i18n Ally, Vitest, Playwright. Formatting is done by ESLint on save; Prettier is intentionally disabled.

## Next

- Read the [architecture overview](../ARCHITECTURE.md)
- Build your first feature: [adding a feature](adding-a-feature.md)
- Delete what you don't need: the `todos` and `dashboard` features are examples. Remove their folders and their links in `src/app/components/AppHeader.vue`.
