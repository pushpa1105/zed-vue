# AGENTS.md

Guidance for AI coding assistants (Claude Code, Copilot, Cursor, …) working in this repo. Humans: see README.md.

## Commands

- Dev: `pnpm dev` · Build: `pnpm build` · Everything CI checks: `pnpm validate`
- Lint: `pnpm lint:fix` · Types: `pnpm typecheck` · Unit: `pnpm test:run` · E2E: `pnpm test:e2e --project=chromium`
- Scaffold: `pnpm new:feature <kebab-name>`
- `src/types/typed-router.d.ts` is generated. Run `pnpm build` (or dev) after adding/renaming pages, before `typecheck`.

## Architecture rules (lint-enforced)

- Layers: `app` → `features` → `shared`. `shared` never imports from features, app or pages.
- Cross-feature imports only via `@/features/<name>` (its `index.ts`). Inside a feature, use relative imports.
- Pages: `src/features/<f>/pages/**` (URL = path below `pages/`) or `src/pages/**`. Use `definePage({ meta })` for layout/auth/title.
- Server data → Pinia Colada (`queries/`), never Pinia stores. API calls → `request(zodSchema, url)` in `api/`.
- Forms → `useZodForm`; zod error messages are i18n keys.
- Every user-facing string goes in `locales/<locale>.json` for ALL locales (a parity test enforces this). Keys are typed.
- UI from `@/shared/ui`; colors only via theme tokens (`bg-primary`, `text-muted-foreground`); logical spacing (`ms-*`, `pe-*`) for RTL.
- Icons: `import IconX from '~icons/lucide/x'`.
- `<script setup lang="ts">` only; no Options API; no auto-imports.

## Gotchas

- MSW 3: the option is `onUnhandledFrame` (not `onUnhandledRequest`).
- Pinia Colada 1.x: parameterised queries are called as `useQuery(() => fooQuery(arg))`.
- TypeScript is pinned to 6.x on purpose (ADR-0006).
- vue-i18n messages are precompiled; escape `@ { } | $` in JSON messages, e.g. `{'@'}`.
