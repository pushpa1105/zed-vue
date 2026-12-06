import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'
import { ApiError } from '@/shared/api'
import { useZodForm } from '../useZodForm'

const schema = z.object({
  email: z.email('invalid-email'),
  age: z.coerce.number().min(18, 'too-young'),
})

type Submit = (values: z.output<typeof schema>) => unknown

function setup(onSubmit = vi.fn<Submit>()) {
  return {
    onSubmit,
    form: useZodForm({
      schema,
      initialValues: { email: '', age: 0 },
      onSubmit,
    }),
  }
}

describe('useZodForm', () => {
  it('blocks submission and reports field errors when invalid', async () => {
    const { form, onSubmit } = setup()
    await form.submit()
    expect(onSubmit).not.toHaveBeenCalled()
    expect(form.errors.value).toEqual({ email: 'invalid-email', age: 'too-young' })
    expect(form.hasErrors.value).toBe(true)
  })

  it('submits parsed output values', async () => {
    const { form, onSubmit } = setup()
    form.values.email = 'a@b.co'
    form.values.age = '30' as unknown as number
    await form.submit()
    expect(onSubmit).toHaveBeenCalledWith({ email: 'a@b.co', age: 30 })
    expect(form.hasErrors.value).toBe(false)
  })

  it('validates a single field without touching the others', () => {
    const { form } = setup()
    form.validateField('email')
    expect(form.errors.value).toEqual({ email: 'invalid-email', age: undefined })
  })

  it('maps 422 server errors onto fields', async () => {
    const { form } = setup(vi.fn<Submit>().mockRejectedValue(new ApiError('Invalid', 422, 'VALIDATION', { email: 'taken' })))
    form.values.email = 'a@b.co'
    form.values.age = 20
    await form.submit()
    expect(form.errors.value).toEqual({ email: 'taken' })
    expect(form.formError.value).toBeNull()
  })

  it('exposes other failures as formError and resets cleanly', async () => {
    const { form } = setup(vi.fn<Submit>().mockRejectedValue(new ApiError('Server down', 503)))
    form.values.email = 'a@b.co'
    form.values.age = 20
    await form.submit()
    expect(form.formError.value).toBe('Server down')
    expect(form.isSubmitting.value).toBe(false)

    form.reset()
    expect(form.values).toEqual({ email: '', age: 0 })
    expect(form.formError.value).toBeNull()
  })
})
