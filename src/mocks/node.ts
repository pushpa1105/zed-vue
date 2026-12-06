import { setupServer } from 'msw/node'
import { handlers } from './handlers'

/** Node mock server used by Vitest (see vitest.setup.ts). Override per test with `server.use(...)`. */
export const server = setupServer(...handlers)
