import { request } from '@/shared/api'
import { DashboardStatsSchema } from '../schemas/dashboard.schema'

export const dashboardApi = {
  stats: () => request(DashboardStatsSchema, '/dashboard/stats'),
}
