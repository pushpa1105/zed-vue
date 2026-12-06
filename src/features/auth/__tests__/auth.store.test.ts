import { http, HttpResponse } from 'msw'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { server } from '@/mocks/node'
import { apiPath } from '@/mocks/utils'
import { DEMO_PASSWORD, DEMO_USER } from '../mocks/auth.handlers'
import { useAuthStore } from '../stores/auth.store'

describe('auth store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('logs in with valid credentials and persists the token', async () => {
    const auth = useAuthStore()
    await auth.login({ email: DEMO_USER.email, password: DEMO_PASSWORD })

    expect(auth.isAuthenticated).toBe(true)
    expect(auth.user).toEqual(DEMO_USER)
    expect(localStorage.getItem('zed:auth-token')).toBeTruthy()
  })

  it('rejects invalid credentials with an ApiError', async () => {
    const auth = useAuthStore()
    await expect(auth.login({ email: DEMO_USER.email, password: 'wrong-password' }))
      .rejects
      .toMatchObject({ name: 'ApiError', status: 401 })
    expect(auth.isAuthenticated).toBe(false)
  })

  it('clears the session when the token is no longer valid', async () => {
    server.use(http.get(apiPath('/auth/me'), () => HttpResponse.json({ message: 'expired' }, { status: 401 })))
    const auth = useAuthStore()
    auth.token = 'stale-token'

    await expect(auth.ensureUser()).resolves.toBeNull()
    expect(auth.isAuthenticated).toBe(false)
  })

  it('logout clears user and token', async () => {
    const auth = useAuthStore()
    await auth.login({ email: DEMO_USER.email, password: DEMO_PASSWORD })
    await auth.logout()
    expect(auth.user).toBeNull()
    expect(auth.token).toBeNull()
  })
})
