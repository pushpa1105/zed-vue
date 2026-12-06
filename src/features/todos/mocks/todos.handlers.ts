import { delay, http, HttpResponse } from 'msw'
import { apiPath, errorBody } from '@/mocks/utils'
import { todosDb } from './todos.db'

export default [
  http.get(apiPath('/todos'), async ({ request }) => {
    await delay()
    const filter = new URL(request.url).searchParams.get('filter') ?? 'all'
    const todos = todosDb.all().filter(todo =>
      filter === 'active'
        ? !todo.completed
        : filter === 'completed'
          ? todo.completed
          : true,
    )
    return HttpResponse.json(todos)
  }),

  http.get(apiPath('/todos/:id'), async ({ params }) => {
    await delay()
    const todo = todosDb.find(String(params.id))
    return todo
      ? HttpResponse.json(todo)
      : HttpResponse.json(errorBody('Todo not found', 'NOT_FOUND'), { status: 404 })
  }),

  http.post(apiPath('/todos'), async ({ request }) => {
    await delay()
    const { title } = await request.json() as { title: string }
    if (title.toLowerCase().includes('error'))
      return HttpResponse.json(errorBody('Validation failed', 'VALIDATION', { title: 'Title must not contain "error" (mock server rule)' }), { status: 422 })
    return HttpResponse.json(todosDb.insert(title), { status: 201 })
  }),

  http.patch(apiPath('/todos/:id'), async ({ params, request }) => {
    await delay()
    const todo = todosDb.update(String(params.id), await request.json() as object)
    return todo
      ? HttpResponse.json(todo)
      : HttpResponse.json(errorBody('Todo not found', 'NOT_FOUND'), { status: 404 })
  }),

  http.delete(apiPath('/todos/:id'), async ({ params }) => {
    await delay()
    return todosDb.remove(String(params.id))
      ? new HttpResponse(null, { status: 204 })
      : HttpResponse.json(errorBody('Todo not found', 'NOT_FOUND'), { status: 404 })
  }),
]
