# API client & mocking

## The HTTP client

[src/shared/api/http.ts](../../src/shared/api/http.ts) wraps `ofetch`:

| Concern | Behaviour |
| --- | --- |
| Base URL | `VITE_API_BASE_URL` |
| Auth | `Authorization: Bearer <token>` from the hook set in `app/plugins/http.ts` |
| Locale | `Accept-Language` = current UI locale |
| Retries | 1 retry for idempotent requests on 408/429/5xx |
| Timeout | 15 s |
| 401 | `onUnauthorized` → clear session, toast, redirect to `/login?redirect=…` |
| Errors | Always normalised to `ApiError` |

Use `request(schema, url, options)` for JSON endpoints and `requestVoid(url, options)` for 204s:

```ts
request(TodoSchema, `/todos/${id}`, { method: 'PATCH', body: { completed: true } })
request(TodoListSchema, '/todos', { query: { filter: 'active' } })
```

### `ApiError`

```ts
try { … } catch (e) {
  const error = toApiError(e)
  error.status        // 0 for network errors
  error.code          // backend code, or 'NETWORK' | 'HTTP' | 'INVALID_RESPONSE'
  error.details       // e.g. field errors for 422
  error.isUnauthorized / isForbidden / isNotFound / isValidation / isNetwork
}
```

The expected error body is `{ message, code?, details? }`; adapt `ErrorBodySchema` in [errors.ts](../../src/shared/api/errors.ts) to your backend.

## Mocking with MSW

One set of handlers powers three environments:

| Environment | Started by | Toggle |
| --- | --- | --- |
| `pnpm dev` | `main.ts` → `src/mocks/browser.ts` | `VITE_ENABLE_MOCKS` |
| Vitest | `vitest.setup.ts` → `src/mocks/node.ts` | always |
| Playwright | `pnpm build --mode e2e` (`.env.e2e`) | always |

The mock layer is removed from production builds entirely (the dynamic import sits behind a statically-replaced env check).

### Writing handlers

Create `src/features/<name>/mocks/<anything>.handlers.ts` with a default export — it's picked up automatically:

```ts
import { delay, http, HttpResponse } from 'msw'
import { apiPath, errorBody } from '@/mocks/utils'

export default [
  http.get(apiPath('/invoices'), async () => {
    await delay()
    return HttpResponse.json([{ id: '1', amount: 100 }])
  }),
  http.post(apiPath('/invoices'), () =>
    HttpResponse.json(errorBody('Validation failed', 'VALIDATION', { amount: 'Too low' }), { status: 422 })),
]
```

`apiPath()` produces a pattern that matches in both the browser and Node.

### Overriding in a test

```ts
server.use(http.get(apiPath('/auth/me'), () => HttpResponse.json({ message: 'expired' }, { status: 401 })))
```

Overrides are reset after each test. Unhandled requests fail the test (`onUnhandledFrame: 'error'`).

> MSW 3 renamed `onUnhandledRequest` → `onUnhandledFrame`.

### Updating the service worker

After upgrading MSW: `pnpm exec msw init public`.
