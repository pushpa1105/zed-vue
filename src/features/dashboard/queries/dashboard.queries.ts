import { defineQueryOptions } from '@pinia/colada'
import { dashboardApi } from '../api/dashboard.api'

export const dashboardStatsQuery = defineQueryOptions({
  key: ['dashboard', 'stats'],
  query: dashboardApi.stats,
  staleTime: 60_000,
})
