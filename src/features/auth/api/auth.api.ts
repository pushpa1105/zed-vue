import type { LoginInput } from '../schemas/auth.schema'
import { request, requestVoid } from '@/shared/api'
import { LoginResponseSchema, UserSchema } from '../schemas/auth.schema'

export const authApi = {
  login: (body: LoginInput) => request(LoginResponseSchema, '/auth/login', { method: 'POST', body }),
  me: () => request(UserSchema, '/auth/me'),
  logout: () => requestVoid('/auth/logout', { method: 'POST' }),
}
