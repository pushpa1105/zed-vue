import type { App } from 'vue'
import { PiniaColada } from '@pinia/colada'
import { createHead } from '@unhead/vue/client'
import { createPinia } from 'pinia'
import { i18n } from '@/shared/i18n'
import { router } from '../router'
import { installErrorHandling } from './errors'
import { installHttp } from './http'

/**
 * Single place where the app is assembled. Order matters:
 * pinia -> colada (uses pinia) -> http (uses stores) -> router (guards use stores).
 */
export function installPlugins(app: App) {
  app.use(createPinia())
  app.use(PiniaColada, {
    queryOptions: {
      staleTime: 30_000, // treat data as fresh for 30s -> no refetch on every mount
      gcTime: 5 * 60_000, // keep unused cache entries for 5 minutes
    },
  })
  app.use(i18n)
  app.use(createHead())

  installHttp()
  installErrorHandling(app)

  app.use(router)
}
