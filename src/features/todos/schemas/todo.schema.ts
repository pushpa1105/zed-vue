import { z } from 'zod'

export const TodoSchema = z.object({
  id: z.string(),
  title: z.string(),
  completed: z.boolean(),
  createdAt: z.iso.datetime().transform(value => new Date(value)),
})
export type Todo = z.infer<typeof TodoSchema>

export const TodoListSchema = z.array(TodoSchema)

export const TODO_FILTERS = ['all', 'active', 'completed'] as const
export type TodoFilter = (typeof TODO_FILTERS)[number]

export const TodoInputSchema = z.object({
  title: z.string().trim().min(3, 'todos.validation.titleMin').max(120, 'todos.validation.titleMax'),
})
export type TodoInput = z.infer<typeof TodoInputSchema>

export type TodoPatch = Partial<Pick<Todo, 'title' | 'completed'>>
