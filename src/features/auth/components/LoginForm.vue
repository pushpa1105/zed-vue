<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useZodForm } from '@/shared/composables'
import { Button, FormField, Input } from '@/shared/ui'
import { LoginInputSchema } from '../schemas/auth.schema'
import { useAuthStore } from '../stores/auth.store'

const emit = defineEmits<{ success: [] }>()

const { t } = useI18n()
const auth = useAuthStore()

const { values, errors, formError, isSubmitting, submit, validateField, submitCount } = useZodForm({
  schema: LoginInputSchema,
  initialValues: { email: 'demo@example.com', password: '' },
  async onSubmit(input) {
    await auth.login(input)
    emit('success')
  },
})

function onBlur(field: 'email' | 'password') {
  if (submitCount.value > 0)
    validateField(field)
}
</script>

<template>
  <form class="grid gap-4" novalidate @submit.prevent="submit">
    <FormField v-slot="{ id, describedBy, invalid }" :label="t('auth.email')" :error="errors.email">
      <Input
        :id="id"
        v-model="values.email"
        type="email"
        autocomplete="email"
        :aria-describedby="describedBy"
        :invalid="invalid"
        @blur="onBlur('email')"
      />
    </FormField>

    <FormField v-slot="{ id, describedBy, invalid }" :label="t('auth.password')" :error="errors.password" :hint="t('auth.demoHint')">
      <Input
        :id="id"
        v-model="values.password"
        type="password"
        autocomplete="current-password"
        :aria-describedby="describedBy"
        :invalid="invalid"
        @blur="onBlur('password')"
      />
    </FormField>

    <p v-if="formError" class="rounded-md bg-destructive/10 p-3 text-sm text-destructive" role="alert">
      {{ formError }}
    </p>

    <Button type="submit" class="w-full" :loading="isSubmitting">
      {{ t('auth.signIn') }}
    </Button>
  </form>
</template>
