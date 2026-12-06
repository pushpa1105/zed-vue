import { useAuthStore } from '@/features/auth'
import { configureHttp } from '@/shared/api'
import { i18n } from '@/shared/i18n'
import { toast } from '@/shared/ui'
import { router } from '../router'

/** Connects the feature-agnostic HTTP client to auth + routing. */
export function installHttp() {
  const auth = useAuthStore()

  configureHttp({
    getToken: () => auth.token,
    onUnauthorized() {
      if (!auth.isAuthenticated)
        return
      auth.clearSession()
      toast.error(i18n.global.t('errors.unauthorized'))
      const current = router.currentRoute.value
      if (current.meta.requiresAuth) {
        router.replace({
          path: '/login',
          query: { redirect: current.fullPath },
        })
      }
    },
  })
}
