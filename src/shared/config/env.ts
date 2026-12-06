import { z } from 'zod'

/**
 * Validated, typed runtime config. Import `env` instead of touching `import.meta.env`
 * so a missing/invalid variable fails loudly at startup instead of deep in the app.
 * Add new variables here AND in src/types/env.d.ts AND .env.example.
 */
const EnvSchema = z.object({
  APP_NAME: z.string().min(1),
  API_BASE_URL: z.string().min(1),
  ENABLE_MOCKS: z.stringbool().default(false),
  MODE: z.string(),
  DEV: z.boolean(),
  PROD: z.boolean(),
})

const parsed = EnvSchema.safeParse({
  APP_NAME: import.meta.env.VITE_APP_NAME,
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  ENABLE_MOCKS: import.meta.env.VITE_ENABLE_MOCKS,
  MODE: import.meta.env.MODE,
  DEV: import.meta.env.DEV,
  PROD: import.meta.env.PROD,
})

if (!parsed.success)
  throw new Error(`Invalid environment configuration:\n${z.prettifyError(parsed.error)}`)

export const env = Object.freeze(parsed.data)
