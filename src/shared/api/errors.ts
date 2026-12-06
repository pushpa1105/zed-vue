import { FetchError } from 'ofetch'
import { z } from 'zod'

/** Shape every backend error is normalised to. UI code only ever deals with `ApiError`. */
export class ApiError extends Error {
  override readonly name = 'ApiError'

  constructor(
    message: string,
    readonly status: number,
    readonly code: string = 'UNKNOWN',
    readonly details?: unknown,
  ) {
    super(message)
  }

  get isUnauthorized() { return this.status === 401 }
  get isForbidden() { return this.status === 403 }
  get isNotFound() { return this.status === 404 }
  get isValidation() { return this.status === 422 || this.code === 'VALIDATION' }
  get isNetwork() { return this.status === 0 }
}

/** Expected error body from the API: `{ message, code?, details? }` */
const ErrorBodySchema = z.object({
  message: z.string(),
  code: z.string().optional(),
  details: z.unknown().optional(),
})

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError)
    return error

  if (error instanceof FetchError) {
    const body = ErrorBodySchema.safeParse(error.data)
    const status = error.statusCode ?? 0
    if (body.success)
      return new ApiError(body.data.message, status, body.data.code, body.data.details)
    return new ApiError(status === 0
      ? 'Network error'
      : error.statusMessage || error.message, status, status === 0
      ? 'NETWORK'
      : 'HTTP')
  }

  if (error instanceof z.ZodError)
    return new ApiError('Unexpected response from server', 0, 'INVALID_RESPONSE', error.issues)

  return new ApiError(error instanceof Error
    ? error.message
    : String(error), 0)
}
