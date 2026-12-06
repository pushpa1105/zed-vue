import { env } from '@/shared/config'

/**
 * Build an MSW path for an API endpoint that matches regardless of origin,
 * so the same handlers work in the browser (dev/e2e) and in Node (Vitest).
 *
 * @example http.get(apiPath('/todos'), ...)
 */
export function apiPath(path: string) {
  const base = env.API_BASE_URL.replace(/\/$/, '')
  return base.startsWith('http')
    ? `${base}${path}`
    : `*${base}${path}`
}

export function errorBody(message: string, code?: string, details?: unknown) {
  return { message, code, details }
}
