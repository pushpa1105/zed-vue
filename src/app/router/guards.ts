import type { Router } from 'vue-router'
import { useAuthStore } from '@/features/auth'
import { logger } from '@/shared/lib'

export function installGuards(router: Router) {
  // ── Authentication ────────────────────────────────────────────────────────
  router.beforeEach(async (to) => {
    const auth = useAuthStore()

    if (auth.isAuthenticated)
      await auth.ensureUser().catch(error => logger.warn('Could not load current user', error))

    if (to.meta.requiresAuth && !auth.isAuthenticated) {
      return {
        path: '/login',
        query: { redirect: to.fullPath },
      }
    }

    if (to.meta.guestOnly && auth.isAuthenticated)
      return { path: '/dashboard' }
  })

  // ── Stale deployments ─────────────────────────────────────────────────────
  // After a new deploy, old lazy chunks are gone. Reload once to pick up the new build.
  router.onError((error, to) => {
    const isChunkError = /Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(String(error?.message))
    if (isChunkError && !sessionStorage.getItem('chunk-reload')) {
      sessionStorage.setItem('chunk-reload', '1')
      window.location.assign(to.fullPath)
      return
    }
    logger.error('Navigation error', error)
  })

  router.afterEach(() => sessionStorage.removeItem('chunk-reload'))
}
