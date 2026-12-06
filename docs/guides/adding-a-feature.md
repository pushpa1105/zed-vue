# Adding a feature

## 1. Scaffold

```bash
pnpm new:feature invoices            # with a page at /invoices
pnpm new:feature billing-settings --no-page
```

This creates `src/features/invoices/` with schema, API, queries, MSW handlers, locales for every language in `src/locales`, typed i18n namespace, a page and a passing test. The route, mocks and translations are discovered automatically — there is no central registry to edit.

## 2. Define the contract (`schemas/`)

```ts
export const InvoiceSchema = z.object({
  id: z.string(),
  amount: z.number(),
  dueAt: z.iso.datetime().transform(v => new Date(v)),
})
export type Invoice = z.infer<typeof InvoiceSchema>
```

Types are derived from schemas, never written twice.

## 3. Call the API (`api/`)

```ts
export const invoicesApi = {
  list: () => request(InvoiceListSchema, '/invoices'),
  pay: (id: string) => request(InvoiceSchema, `/invoices/${id}/pay`, { method: 'POST' }),
}
```

`request()` adds auth + `Accept-Language`, retries transient failures, validates the response and throws `ApiError`.

## 4. Cache it (`queries/`)

```ts
export const invoiceKeys = { root: ['invoices'] as const, list: ['invoices', 'list'] as const }
export const invoiceListQuery = defineQueryOptions({ key: invoiceKeys.list, query: invoicesApi.list })

export function usePayInvoice() {
  const queryCache = useQueryCache()
  return useMutation({
    mutation: invoicesApi.pay,
    onSettled: () => queryCache.invalidateQueries({ key: invoiceKeys.root }),
  })
}
```

See [state & data](state-and-data.md) for optimistic updates.

## 5. Build the page (`pages/`)

```vue
<script setup lang="ts">
definePage({ meta: { requiresAuth: true, titleKey: 'invoices.title' } })
const { data, isPending, error } = useQuery(invoiceListQuery)
</script>
```

Nested paths follow the file system: `pages/invoices/[id].vue` → `/invoices/:id`.

## 6. Translate (`locales/`)

Keys in `locales/en.json` are available as `t('invoices.<key>')` with autocompletion. Add the same keys to every other locale — the locale parity test fails otherwise.

## 7. Expose a public API (`index.ts`)

Only export what other features need (a component, a query, a type). Everything else stays private.

## 8. Navigation

Add a link in `src/app/components/AppHeader.vue` if the feature has a top-level page.

## Checklist

- [ ] Schema validates real backend payloads
- [ ] Loading, empty and error states handled
- [ ] Strings translated in all locales
- [ ] Mutations invalidate the right keys
- [ ] Tests for the API contract and main interactions
- [ ] Only necessary exports in `index.ts`
