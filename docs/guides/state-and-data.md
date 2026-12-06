# State & data fetching

## Two kinds of state

| | Server state | Client state |
| --- | --- | --- |
| Examples | todos, invoices, current stats | session token, wizard step, sidebar open |
| Owner | the backend (you hold a cached copy) | the browser |
| Tool | **Pinia Colada** (`queries/`) | **Pinia** (`stores/`) or local `ref` |

Putting server data in Pinia stores means re-implementing caching, deduplication, refetching and invalidation by hand. Don't.

## Queries

```ts
// queries/todos.queries.ts
export const todoKeys = {
  root: ['todos'] as const,
  lists: ['todos', 'list'] as const,
  list: (filter: TodoFilter) => ['todos', 'list', filter] as const,
  detail: (id: string) => ['todos', 'detail', id] as const,
}

export const todoListQuery = defineQueryOptions((filter: TodoFilter) => ({
  key: todoKeys.list(filter),
  query: () => todosApi.list(filter),
}))
```

```ts
// in a component
const { data, isPending, isLoading, error, refresh, refetch } = useQuery(() => todoListQuery(filter.value))
```

- Parameterless queries: `useQuery(dashboardStatsQuery)`
- The getter makes the query reactive: when `filter` changes, a new key is fetched (and cached).
- `isPending` = no data yet (show skeleton). `isLoading` = request in flight (show spinner on refresh).
- `refresh()` respects `staleTime`; `refetch()` always hits the network.

Global defaults (`src/app/plugins/index.ts`): `staleTime: 30s`, `gcTime: 5min`. Override per query.

### Keys are hierarchical

`invalidateQueries({ key: ['todos'] })` invalidates every todo query; `['todos', 'list']` only lists; add `exact: true` for a single entry. Always build keys from a `xxxKeys` factory.

## Mutations

```ts
export function useCreateTodo() {
  const queryCache = useQueryCache()
  return useMutation({
    mutation: (input: TodoInput) => todosApi.create(input),
    onSettled: () => queryCache.invalidateQueries({ key: todoKeys.lists }),
  })
}
```

```ts
const { mutate, mutateAsync, isLoading, error } = useCreateTodo()
```

Use `mutateAsync` when you need to `await` (forms, then navigate); `mutate` for fire-and-forget (errors stay in `error`).

### Optimistic updates

See `useUpdateTodo` in [todos.queries.ts](../../src/features/todos/queries/todos.queries.ts):

1. `onMutate`: cancel in-flight queries, snapshot current data, write the expected result with `setQueriesData`/`setQueryData`, return the snapshot.
2. `onError`: restore the snapshot.
3. `onSettled`: invalidate to re-sync with the server.

## Stores (client state)

Use setup stores and keep them small:

```ts
export const useAuthStore = defineStore('auth', () => {
  const token = useLocalStorage<string | null>(STORAGE_KEYS.authToken, null)
  const isAuthenticated = computed(() => !!token.value)
  // …
  return { token, isAuthenticated, login, logout }
})
if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
```

- Persist with VueUse `useLocalStorage`; register keys in `src/shared/config/storage-keys.ts`.
- Clearing the session also clears the query cache so one user's data never leaks to the next.

## Where does state go? (decision tree)

1. Comes from the server? → query.
2. Needed by one component? → `ref` in that component.
3. Needed by a subtree? → `provide`/`inject` or a composable.
4. Needed app-wide, or must survive navigation? → Pinia store.
5. Should be shareable via URL (filters, tabs, pagination)? → route query (see the todos filter).
