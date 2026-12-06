<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import IconCheckCheck from '~icons/lucide/check-check'
import IconDollar from '~icons/lucide/circle-dollar-sign'
import IconRefresh from '~icons/lucide/refresh-cw'
import IconTrendingUp from '~icons/lucide/trending-up'
import IconUsers from '~icons/lucide/users'
import { useAuthStore } from '@/features/auth'
import { Button } from '@/shared/ui'
import StatCard from '../components/StatCard.vue'
import { dashboardStatsQuery } from '../queries/dashboard.queries'

definePage({
  meta: { requiresAuth: true, titleKey: 'dashboard.title' },
})

const { t, n, d } = useI18n()
const auth = useAuthStore()
const { data: stats, isPending, isLoading, refresh, error } = useQuery(dashboardStatsQuery)

const cards = computed(() => [
  {
    label: t('dashboard.activeUsers'),
    icon: IconUsers,
    value: stats.value && n(stats.value.activeUsers, 'compact'),
  },
  {
    label: t('dashboard.revenue'),
    icon: IconDollar,
    value: stats.value && n(stats.value.revenue, 'currency'),
  },
  {
    label: t('dashboard.conversion'),
    icon: IconTrendingUp,
    value: stats.value && n(stats.value.conversionRate, 'percent'),
  },
  {
    label: t('dashboard.todosDone'),
    icon: IconCheckCheck,
    value: stats.value && `${n(stats.value.completedTodos)} / ${n(stats.value.totalTodos)}`,
  },
])
</script>

<template>
  <div class="grid gap-6">
    <header class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">
          {{ t('dashboard.greeting', { name: auth.user?.name ?? '' }) }}
        </h1>
        <p v-if="stats" class="text-sm text-muted-foreground">
          {{ t('dashboard.updatedAt', { time: d(stats.updatedAt, 'time') }) }}
        </p>
      </div>
      <Button variant="outline" size="sm" :loading="isLoading" @click="refresh()">
        <IconRefresh v-if="!isLoading" /> {{ t('dashboard.refresh') }}
      </Button>
    </header>

    <p v-if="error" class="text-destructive" role="alert">
      {{ error.message }}
    </p>

    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" :aria-label="t('dashboard.title')">
      <StatCard v-for="card in cards" :key="card.label" v-bind="card" :loading="isPending" />
    </section>
  </div>
</template>
