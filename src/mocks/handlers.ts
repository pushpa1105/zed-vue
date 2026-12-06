import type { RequestHandler } from 'msw'

/**
 * Every feature contributes its own mock handlers in `features/<name>/mocks/*.handlers.ts`
 * (default export: RequestHandler[]). They're collected here automatically and shared by
 * the browser worker (dev, e2e) and the Node server (unit tests).
 */
const modules = import.meta.glob<RequestHandler[]>('../features/*/mocks/*.handlers.ts', {
  eager: true,
  import: 'default',
})

export const handlers: RequestHandler[] = Object.values(modules).flat()
