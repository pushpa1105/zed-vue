<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui'
import LoginForm from '../components/LoginForm.vue'

definePage({
  meta: { layout: 'auth', guestOnly: true, titleKey: 'auth.title' },
})

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

function onSuccess() {
  const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
    ? route.query.redirect
    : '/dashboard'
  router.replace(redirect)
}
</script>

<template>
  <Card class="w-full max-w-sm">
    <CardHeader>
      <CardTitle as="h1" class="text-2xl">
        {{ t('auth.title') }}
      </CardTitle>
      <CardDescription>{{ t('auth.subtitle') }}</CardDescription>
    </CardHeader>
    <CardContent>
      <LoginForm @success="onSuccess" />
    </CardContent>
  </Card>
</template>
