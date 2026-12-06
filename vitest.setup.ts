import { afterAll, afterEach, beforeAll } from 'vitest'
import { server } from '@/mocks/node'

// MSW intercepts `fetch` in tests: the same handlers drive dev mocking and unit tests.
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
