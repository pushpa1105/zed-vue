import type { User } from '../schemas/auth.schema'
import { delay, http, HttpResponse } from 'msw'
import { apiPath, errorBody } from '@/mocks/utils'

export const DEMO_USER: User = {
  id: 'u_1',
  name: 'Ada Lovelace',
  email: 'demo@example.com',
  role: 'admin',
  avatarUrl: null,
}
export const DEMO_PASSWORD = 'password123'
const DEMO_TOKEN = 'demo-token'

export default [
  http.post(apiPath('/auth/login'), async ({ request }) => {
    await delay()
    const body = await request.json() as { email?: string, password?: string }
    if (body.email !== DEMO_USER.email || body.password !== DEMO_PASSWORD)
      return HttpResponse.json(errorBody('Invalid email or password', 'INVALID_CREDENTIALS'), { status: 401 })
    return HttpResponse.json({ token: DEMO_TOKEN, user: DEMO_USER })
  }),

  http.get(apiPath('/auth/me'), async ({ request }) => {
    await delay()
    if (request.headers.get('Authorization') !== `Bearer ${DEMO_TOKEN}`)
      return HttpResponse.json(errorBody('Unauthorized'), { status: 401 })
    return HttpResponse.json(DEMO_USER)
  }),

  http.post(apiPath('/auth/logout'), () => new HttpResponse(null, { status: 204 })),
]
