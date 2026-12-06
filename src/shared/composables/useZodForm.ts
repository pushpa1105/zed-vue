import type { z } from 'zod'
import { computed, reactive, ref, toRaw } from 'vue'
import { toApiError } from '@/shared/api'
import { logger } from '@/shared/lib'

type FieldErrors<T> = Partial<Record<keyof T & string, string>>

interface UseZodFormOptions<TSchema extends z.ZodObject> {
  schema: TSchema
  initialValues: z.input<TSchema>
  /**
   * Receives the parsed (output) values.
   * Throw an `ApiError` with status 422 and `details: { field: message }` to map server errors to fields.
   */
  onSubmit: (values: z.output<TSchema>) => unknown
}

/**
 * Minimal, fully typed form state powered by zod (no form library needed).
 * - validates everything on submit; `validateField` for on-blur validation
 * - maps 422 server validation errors onto fields
 * - exposes `formError` for non-field failures
 *
 * @example
 * const { values, errors, submit, isSubmitting } = useZodForm({ schema, initialValues, onSubmit })
 */
export function useZodForm<TSchema extends z.ZodObject>(options: UseZodFormOptions<TSchema>) {
  type Values = z.input<TSchema>
  type Field = keyof Values & string

  const values = reactive(structuredClone(options.initialValues)) as Values
  const errors = ref<FieldErrors<Values>>({})
  const formError = ref<string | null>(null)
  const isSubmitting = ref(false)
  const submitCount = ref(0)

  function collectErrors(result: z.ZodSafeParseResult<z.output<TSchema>>): FieldErrors<Values> {
    const next: FieldErrors<Values> = {}
    if (!result.success) {
      for (const issue of result.error.issues) {
        const key = issue.path[0] as Field | undefined
        if (key && !next[key])
          next[key] = issue.message
      }
    }
    return next
  }

  function validate() {
    const result = options.schema.safeParse(toRaw(values))
    errors.value = collectErrors(result)
    return result
  }

  function validateField(field: Field) {
    const all = collectErrors(options.schema.safeParse(toRaw(values)))
    errors.value = { ...errors.value, [field]: all[field] }
  }

  async function submit() {
    submitCount.value++
    formError.value = null
    const result = validate()
    if (!result.success)
      return
    isSubmitting.value = true
    try {
      await options.onSubmit(result.data)
    }
    catch (error) {
      const apiError = toApiError(error)
      if (apiError.isValidation && apiError.details && typeof apiError.details === 'object')
        errors.value = apiError.details as FieldErrors<Values>
      else
        formError.value = apiError.message
      logger.warn('Form submission failed', apiError)
    }
    finally {
      isSubmitting.value = false
    }
  }

  function reset() {
    Object.assign(values as object, structuredClone(options.initialValues))
    errors.value = {}
    formError.value = null
    submitCount.value = 0
  }

  return {
    values,
    errors,
    formError,
    isSubmitting,
    submitCount,
    hasErrors: computed(() => Object.values(errors.value).some(Boolean)),
    validate,
    validateField,
    submit,
    reset,
  }
}
