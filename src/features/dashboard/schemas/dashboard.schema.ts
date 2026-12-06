import { z } from 'zod'

export const DashboardStatsSchema = z.object({
  activeUsers: z.number(),
  revenue: z.number(),
  conversionRate: z.number(),
  totalTodos: z.number(),
  completedTodos: z.number(),
  updatedAt: z.iso.datetime().transform(value => new Date(value)),
})
export type DashboardStats = z.infer<typeof DashboardStatsSchema>
