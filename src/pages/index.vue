<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconDatabase from '~icons/lucide/database'
import IconLanguages from '~icons/lucide/languages'
import IconPalette from '~icons/lucide/palette'
import IconRoute from '~icons/lucide/route'
import { Button, Card, CardDescription, CardHeader, CardTitle } from '@/shared/ui'

definePage({
  meta: { titleKey: 'home.title' },
})

const { t } = useI18n()

const features = [
  { key: 'routing', icon: IconRoute },
  { key: 'data', icon: IconDatabase },
  { key: 'theme', icon: IconPalette },
  { key: 'i18n', icon: IconLanguages },
] as const
</script>

<template>
  <div class="grid gap-16 py-8">
    <section class="mx-auto grid max-w-3xl gap-6 text-center">
      <h1 class="text-4xl font-bold tracking-tight text-balance sm:text-5xl">
        {{ t('home.headline') }}
      </h1>
      <p class="text-lg text-pretty text-muted-foreground">
        {{ t('home.lead') }}
      </p>
      <div class="flex flex-wrap justify-center gap-3">
        <Button as-child size="lg">
          <RouterLink to="/dashboard">
            {{ t('home.cta') }}
          </RouterLink>
        </Button>
        <Button as-child size="lg" variant="outline">
          <RouterLink to="/settings">
            {{ t('home.secondaryCta') }}
          </RouterLink>
        </Button>
      </div>
    </section>

    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card v-for="feature in features" :key="feature.key">
        <CardHeader>
          <component :is="feature.icon" class="mb-2 size-6 text-primary" aria-hidden="true" />
          <CardTitle as="h2">
            {{ t(`home.features.${feature.key}.title`) }}
          </CardTitle>
          <CardDescription>{{ t(`home.features.${feature.key}.body`) }}</CardDescription>
        </CardHeader>
      </Card>
    </section>
  </div>
</template>
