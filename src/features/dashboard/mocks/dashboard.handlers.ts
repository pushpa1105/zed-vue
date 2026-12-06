import { delay, http, HttpResponse } from 'msw'
import { apiPath } from '@/mocks/utils'

export default [
  http.get(apiPath('/dashboard/stats'), async () => {
    await delay()
    return HttpResponse.json({
      activeUsers: 12_840,
      revenue: 482_310.75,
      conversionRate: 0.0342,
      totalTodos: 48,
      completedTodos: 31,
      updatedAt: new Date().toISOString(),
    })
  }),
]
