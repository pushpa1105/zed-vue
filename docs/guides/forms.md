# Forms & validation

Forms use [`useZodForm`](../../src/shared/composables/useZodForm.ts): a ~100-line composable instead of a form library. The zod schema defines validation **and** the submitted type.

```vue
<script setup lang="ts">
const schema = z.object({
  title: z.string().trim().min(3, 'todos.validation.titleMin'),
})

const { values, errors, formError, isSubmitting, submit, validateField, reset } = useZodForm({
  schema,
  initialValues: { title: '' },
  async onSubmit(input) {      // input: z.output<typeof schema> – already trimmed/coerced
    await createTodo(input)
    reset()
  },
})
</script>

<template>
  <form novalidate @submit.prevent="submit">
    <FormField v-slot="{ id, describedBy, invalid }" :label="t('todos.newLabel')" :error="errors.title">
      <Input :id="id" v-model="values.title" :aria-describedby="describedBy" :invalid="invalid" />
    </FormField>
    <p v-if="formError" role="alert">{{ formError }}</p>
    <Button type="submit" :loading="isSubmitting">Save</Button>
  </form>
</template>
```

## Conventions

- **Error messages are i18n keys.** Write `z.string().min(3, 'feature.validation.key')`. `FormField` translates keys automatically and shows plain strings as-is (e.g. server messages).
- **Server validation**: throw/return a 422 with `details: { field: 'message' }` — `useZodForm` maps it onto `errors`. Other failures land in `formError`.
- **When to validate**: on submit, then on blur for touched fields (`if (submitCount.value) validateField('email')`). Avoid validating on every keystroke before the first submit.
- **Accessibility**: `FormField` wires `<label for>`, `aria-describedby` and `aria-invalid`; error messages use `role="alert"`. Use `novalidate` on the form so the native bubbles don't conflict.

## Need more?

For very large/dynamic forms (field arrays, wizard steps with per-step schemas) you can adopt a form library. Prefer one that supports Standard Schema so the zod schemas carry over.
