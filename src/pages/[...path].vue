<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Button } from '@/shared/ui'

definePage({
  meta: { titleKey: 'notFound.title' },
})

const { t } = useI18n()
</script>

<template>
  <div class="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
    <p class="text-7xl font-bold text-primary">
      404
    </p>
    <h1 class="text-2xl font-semibold">
      {{ t('notFound.title') }}
    </h1>
    <p class="text-muted-foreground">
      {{ t('notFound.body') }}
    </p>
    <Button as-child>
      <RouterLink to="/">
        {{ t('common.goHome') }}
      </RouterLink>
    </Button>
  </div>
</template>
