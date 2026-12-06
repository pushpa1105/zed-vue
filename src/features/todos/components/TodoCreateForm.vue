<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconPlus from '~icons/lucide/plus'
import { useZodForm } from '@/shared/composables'
import { Button, FormField, Input, toast } from '@/shared/ui'
import { useCreateTodo } from '../queries/todos.queries'
import { TodoInputSchema } from '../schemas/todo.schema'

const { t } = useI18n()
const { mutateAsync: createTodo } = useCreateTodo()

const { values, errors, isSubmitting, submit, reset, formError } = useZodForm({
  schema: TodoInputSchema,
  initialValues: { title: '' },
  async onSubmit(input) {
    await createTodo(input)
    reset()
    toast.success(t('todos.created'))
  },
})
</script>

<template>
  <form class="flex items-start gap-2" novalidate @submit.prevent="submit">
    <FormField v-slot="{ id, describedBy, invalid }" :label="t('todos.newLabel')" :error="errors.title ?? formError ?? undefined" class="flex-1 [&>label]:sr-only">
      <Input
        :id="id"
        v-model="values.title"
        :placeholder="t('todos.placeholder')"
        :aria-describedby="describedBy"
        :invalid="invalid"
        autocomplete="off"
      />
    </FormField>
    <Button type="submit" :loading="isSubmitting">
      <IconPlus v-if="!isSubmitting" /> {{ t('common.create') }}
    </Button>
  </form>
</template>
