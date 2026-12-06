# Routing & layouts

Routing uses the file-based routing built into **Vue Router 5** (`vue-router/vite`, formerly `unplugin-vue-router`). Configuration: `VueRouter()` in [vite.config.ts](../../vite.config.ts).

## Where pages live

| Folder | URL |
| --- | --- |
| `src/pages/index.vue` | `/` |
| `src/pages/[...path].vue` | catch-all 404 |
| `src/features/auth/pages/login.vue` | `/login` |
| `src/features/todos/pages/todos/index.vue` | `/todos` |
| `src/features/todos/pages/todos/[id].vue` | `/todos/:id` |

For feature pages the `<feature>/pages/` prefix is stripped, so **a feature decides its own URLs** by how it names folders under `pages/`. Folders named `components/` and test files inside `pages/` are ignored.

File naming cheatsheet:

| File | Route |
| --- | --- |
| `index.vue` | `/` of that folder |
| `[id].vue` | `/:id` |
| `[[id]].vue` | `/:id?` (optional) |
| `[...path].vue` | catch-all |
| `users.vue` + `users/` folder | parent with nested children (`<RouterView>` inside `users.vue`) |
| `(group)/` | folder that doesn't add a path segment |

## Typed routes

`src/types/typed-router.d.ts` is generated on `dev`/`build`. It gives you:

```ts
router.push({ name: '/todos/[id]', params: { id: todo.id } }) // checked
const route = useRoute('/todos/[id]')                         // route.params.id: string
```

```vue
<RouterLink :to="{ name: '/todos/[id]', params: { id } }" />
```

Plain string paths (`router.push('/todos')`) are also checked against existing routes.

## Page meta with `definePage()`

```vue
<script setup lang="ts">
definePage({
  meta: {
    layout: 'auth',          // 'default' | 'auth' | 'blank'
    requiresAuth: true,      // redirect to /login?redirect=…
    guestOnly: true,         // redirect signed-in users to /dashboard
    titleKey: 'auth.title',  // i18n key for <title>
  },
})
</script>
```

`definePage` is a compile-time macro extracted by the plugin. Meta is typed in [src/types/router.d.ts](../../src/types/router.d.ts) — add new fields there.

For dynamic titles use `useHead({ title: () => todo.value?.title })` in the page.

## Layouts

[src/app/layouts/index.ts](../../src/app/layouts/index.ts) maps `meta.layout` to a component. `App.vue` wraps `<RouterView>` with it. The default layout is eager; others are lazy chunks. To add one: create the `.vue`, register it in the map, extend the `layout` union in `router.d.ts`.

## Guards

[src/app/router/guards.ts](../../src/app/router/guards.ts):

- **Auth**: loads the current user once per session, enforces `requiresAuth` / `guestOnly`.
- **Stale deployments**: if a lazy chunk 404s after a deploy, the page reloads once to fetch the new build.

Add role-based access by extending `RouteMeta` (e.g. `roles?: Role[]`) and checking it in the same guard.

## Code splitting

Every page is a separate lazy chunk automatically. Shared code is deduplicated by Rolldown; framework code goes into long-lived `vendor-*` chunks.
