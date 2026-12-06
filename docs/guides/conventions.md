# Conventions

## Naming

| Thing | Convention | Example |
| --- | --- | --- |
| Feature folders | kebab-case | `features/user-profile` |
| Components | PascalCase, multi-word for non-pages | `TodoItem.vue`, `UserMenu.vue` |
| Pages | route syntax | `index.vue`, `[id].vue`, `[...path].vue` |
| Composables | `useXxx` | `useZodForm.ts` |
| Stores | `xxx.store.ts` → `useXxxStore` | `auth.store.ts` |
| API modules | `xxx.api.ts` → `xxxApi` | `todos.api.ts` |
| Queries | `xxx.queries.ts` → `xxxQuery`, `useXxxMutation`, `xxxKeys` | `todos.queries.ts` |
| Schemas | `xxx.schema.ts` → `XxxSchema`, `type Xxx` | `todo.schema.ts` |
| Mocks | `xxx.handlers.ts` (default export) | `todos.handlers.ts` |
| Tests | `__tests__/xxx.test.ts` | |
| i18n keys | camelCase, nested by screen/purpose | `todos.deleteConfirm.title` |

## Vue components

- `<script setup lang="ts">` only (enforced), block order `script → template → style`.
- Macro order: `definePage`, `defineOptions`, `defineProps`, `defineEmits`, `defineSlots`, `defineModel`.
- Type-based `defineProps<{…}>()` and `defineEmits<{ event: [payload] }>()`.
- Use `defineModel()` for `v-model`.
- Shared UI components accept `class` and merge it with `cn()`.
- No hard-coded colors or user-facing strings.

## Imports

- `@/` for cross-folder imports, relative within a feature.
- Other features only via `@/features/<name>` (their `index.ts`).
- `import type` for type-only imports (enforced by `verbatimModuleSyntax`).
- Import order is auto-fixed by ESLint.
- No auto-imports: every symbol has a visible origin ([ADR-0004](../adr/0004-composition-api-and-explicit-imports.md)).

## Formatting & linting

ESLint (stylistic) formats: 2 spaces, single quotes, no semicolons. Run `pnpm lint:fix`. Staged files are fixed automatically on commit.

## Git

- Branches: `feat/…`, `fix/…`, `chore/…`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org), checked by commitlint:
  ```
  feat(todos): add bulk complete
  fix(auth): redirect after session expiry
  ```
- Hooks (`simple-git-hooks`): `pre-commit` → lint-staged (oxlint, ESLint, vue-tsc); `commit-msg` → commitlint. Re-install with `pnpm prepare`.

## Pull requests

Must pass `pnpm validate`. Use the PR template checklist.
