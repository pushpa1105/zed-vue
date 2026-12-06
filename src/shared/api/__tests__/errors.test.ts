import { FetchError } from 'ofetch'
import { describe, expect, it } from 'vitest'
import { z } from 'zod'
import { ApiError, toApiError } from '../errors'

function fetchError(status: number, data?: unknown) {
  const error = new FetchError('Request failed')
  Object.assign(error, { statusCode: status, statusMessage: 'Status text', data })
  return error
}

describe('toApiError', () => {
  it('returns ApiError instances unchanged', () => {
    const error = new ApiError('boom', 500)
    expect(toApiError(error)).toBe(error)
  })

  it('reads message, code and details from the response body', () => {
    const error = toApiError(fetchError(422, {
      message: 'Invalid',
      code: 'VALIDATION',
      details: { title: 'Too short' },
    }))
    expect(error).toMatchObject({
      message: 'Invalid',
      status: 422,
      code: 'VALIDATION',
      details: { title: 'Too short' },
    })
    expect(error.isValidation).toBe(true)
  })

  it('falls back to status text when the body is not an error object', () => {
    const error = toApiError(fetchError(503, '<html>'))
    expect(error).toMatchObject({ message: 'Status text', status: 503, code: 'HTTP' })
  })

  it('flags network failures', () => {
    const error = toApiError(new FetchError('fetch failed'))
    expect(error.isNetwork).toBe(true)
    expect(error.code).toBe('NETWORK')
  })

  it('wraps schema mismatches as INVALID_RESPONSE', () => {
    const result = z.object({
      id: z.string(),
    }).safeParse({ id: 1 })
    const error = toApiError(result.error)
    expect(error.code).toBe('INVALID_RESPONSE')
  })

  it('exposes convenience status flags', () => {
    expect(new ApiError('', 401).isUnauthorized).toBe(true)
    expect(new ApiError('', 403).isForbidden).toBe(true)
    expect(new ApiError('', 404).isNotFound).toBe(true)
  })
})
