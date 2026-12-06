import type { TodoFilter, TodoInput, TodoPatch } from '../schemas/todo.schema'
import { request, requestVoid } from '@/shared/api'
import { TodoListSchema, TodoSchema } from '../schemas/todo.schema'

/** Thin, typed transport layer. No caching or UI logic here – see ../queries. */
export const todosApi = {
  list: (filter: TodoFilter) => request(TodoListSchema, '/todos', {
    query: { filter },
  }),
  get: (id: string) => request(TodoSchema, `/todos/${encodeURIComponent(id)}`),
  create: (body: TodoInput) => request(TodoSchema, '/todos', { method: 'POST', body }),
  update: (id: string, body: TodoPatch) => request(TodoSchema, `/todos/${encodeURIComponent(id)}`, { method: 'PATCH', body }),
  remove: (id: string) => requestVoid(`/todos/${encodeURIComponent(id)}`, { method: 'DELETE' }),
}
