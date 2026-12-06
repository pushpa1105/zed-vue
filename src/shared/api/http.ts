import type { FetchOptions } from 'ofetch'
import type { z } from 'zod'
import { ofetch } from 'ofetch'
import { env } from '@/shared/config'
import { i18n } from '@/shared/i18n'
import { toApiError } from './errors'

interface HttpHooks {
  /** Returns the current bearer token, if any. */
  getToken: () => string | null | undefined
  /** Called once per 401 response (e.g. log out + redirect). */
  onUnauthorized: () => void
}

const hooks: HttpHooks = {
  getToken: () => null,
  onUnauthorized: () => {},
}

/**
 * Wire auth into the HTTP layer without `shared` depending on any feature.
 * Called once from the app shell (src/app/plugins/http.ts).
 */
export function configureHttp(next: Partial<HttpHooks>) {
  Object.assign(hooks, next)
}

/**
 * Low-level fetch instance. Prefer `request()` which validates the response.
 * - base URL from env
 * - bearer token + Accept-Language on every request
 * - retries idempotent requests once on network/5xx errors
 * - all failures are normalised to `ApiError`
 */
export const http = ofetch.create({
  baseURL: env.API_BASE_URL,
  timeout: 15_000,
  retry: 1,
  retryStatusCodes: [408, 429, 500, 502, 503, 504],
  onRequest({ options }) {
    const headers = new Headers(options.headers)
    const token = hooks.getToken()
    if (token)
      headers.set('Authorization', `Bearer ${token}`)
    headers.set('Accept-Language', i18n.global.locale.value)
    options.headers = headers
  },
  onResponseError({ response }) {
    if (response.status === 401)
      hooks.onUnauthorized()
  },
})

/**
 * Typed + runtime-validated request. The zod schema is the single source of truth
 * for the response type, so a backend contract change surfaces as a clear error.
 *
 * @example const todo = await request(TodoSchema, `/todos/${id}`)
 */
export async function request<TSchema extends z.ZodType>(
  schema: TSchema,
  url: string,
  options?: FetchOptions<'json'>,
): Promise<z.output<TSchema>> {
  try {
    const data = await http<unknown>(url, options)
    return schema.parse(data)
  }
  catch (error) {
    throw toApiError(error)
  }
}

/** For endpoints with no meaningful body (204, fire-and-forget). */
export async function requestVoid(url: string, options?: FetchOptions<'json'>): Promise<void> {
  try {
    await http(url, options)
  }
  catch (error) {
    throw toApiError(error)
  }
}
