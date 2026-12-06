import type { LoginInput, User } from '../schemas/auth.schema'
import { useQueryCache } from '@pinia/colada'
import { useLocalStorage } from '@vueuse/core'
import { acceptHMRUpdate, defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { toApiError } from '@/shared/api'
import { STORAGE_KEYS } from '@/shared/config'
import { authApi } from '../api/auth.api'

/**
 * Client/session state only. Server data (lists, details, ...) belongs in Pinia Colada queries,
 * not in stores. See docs/guides/state-and-data.md
 *
 * NOTE: the token is kept in localStorage for demo simplicity. For production prefer an
 * httpOnly, SameSite cookie set by the backend – see docs/guides/security.md
 */
export const useAuthStore = defineStore('auth', () => {
  const token = useLocalStorage<string | null>(STORAGE_KEYS.authToken, null)
  const user = ref<User | null>(null)
  const queryCache = useQueryCache()

  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  async function login(input: LoginInput) {
    const session = await authApi.login(input)
    token.value = session.token
    user.value = session.user
  }

  /** Loads the current user once per session. Safe to call from route guards. */
  async function ensureUser(): Promise<User | null> {
    if (!token.value)
      return null
    if (user.value)
      return user.value
    try {
      user.value = await authApi.me()
    }
    catch (error) {
      if (toApiError(error).isUnauthorized)
        clearSession()
      else
        throw error
    }
    return user.value
  }

  /** Drop local session state and every cached server response (no data leaks between users). */
  function clearSession() {
    token.value = null
    user.value = null
    queryCache.getEntries().forEach(entry => queryCache.remove(entry))
  }

  async function logout() {
    await authApi.logout().catch(() => {})
    clearSession()
  }

  return {
    token,
    user,
    isAuthenticated,
    isAdmin,
    login,
    ensureUser,
    logout,
    clearSession,
  }
})

if (import.meta.hot)
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot))
