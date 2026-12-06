/// <reference types="vite/client" />

/** Keep in sync with src/shared/config/env.ts and .env.example */
interface ViteTypeOptions {
  strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly VITE_APP_NAME: string
  readonly VITE_API_BASE_URL: string
  readonly VITE_ENABLE_MOCKS?: string
  readonly VITE_BASE_URL?: string
  readonly VITE_API_PROXY_TARGET?: string
  readonly VITE_DEVTOOLS?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
