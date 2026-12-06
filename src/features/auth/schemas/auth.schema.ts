import { z } from 'zod'

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  role: z.enum(['admin', 'member']),
  avatarUrl: z.url().nullable(),
})
export type User = z.infer<typeof UserSchema>

export const LoginInputSchema = z.object({
  email: z.email('auth.validation.email'),
  password: z.string().min(8, 'auth.validation.passwordMin'),
})
export type LoginInput = z.infer<typeof LoginInputSchema>

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: UserSchema,
})
