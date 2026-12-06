import type { Todo, TodoFilter, TodoInput, TodoPatch } from '../schemas/todo.schema'
import { defineQueryOptions, useMutation, useQueryCache } from '@pinia/colada'
import { todosApi } from '../api/todos.api'

/**
 * Hierarchical query keys: invalidating `todoKeys.root` refreshes every todo query,
 * `todoKeys.lists` only the lists, etc.
 */
export const todoKeys = {
  root: ['todos'] as const,
  lists: ['todos', 'list'] as const,
  list: (filter: TodoFilter) => ['todos', 'list', filter] as const,
  detail: (id: string) => ['todos', 'detail', id] as const,
}

/** `useQuery(() => todoListQuery(filter.value))` */
export const todoListQuery = defineQueryOptions((filter: TodoFilter) => ({
  key: todoKeys.list(filter),
  query: () => todosApi.list(filter),
}))

/** `useQuery(() => todoDetailQuery(id))` */
export const todoDetailQuery = defineQueryOptions((id: string) => ({
  key: todoKeys.detail(id),
  query: () => todosApi.get(id),
}))

export function useCreateTodo() {
  const queryCache = useQueryCache()
  return useMutation({
    mutation: (input: TodoInput) => todosApi.create(input),
    onSettled: () => queryCache.invalidateQueries({ key: todoKeys.lists }),
  })
}

/**
 * Optimistic update: the UI changes instantly, rolls back if the request fails,
 * and re-syncs with the server either way.
 */
export function useUpdateTodo() {
  const queryCache = useQueryCache()
  return useMutation({
    mutation: ({ id, patch }: { id: string, patch: TodoPatch }) => todosApi.update(id, patch),

    onMutate({ id, patch }) {
      queryCache.cancelQueries({ key: todoKeys.root })
      const previousLists = queryCache.getEntries({ key: todoKeys.lists }).map(entry => [entry.key, entry.state.value.data] as const)
      const previousDetail = queryCache.getQueryData<Todo>(todoKeys.detail(id))

      queryCache.setQueriesData<Todo[]>({ key: todoKeys.lists }, list => list?.map(todo => todo.id === id
        ? {
            ...todo,
            ...patch,
          }
        : todo) ?? [])
      if (previousDetail) {
        queryCache.setQueryData(todoKeys.detail(id), {
          ...previousDetail,
          ...patch,
        })
      }

      return { previousLists, previousDetail }
    },

    onError(_error, { id }, context) {
      context?.previousLists?.forEach(([key, data]) => queryCache.setQueryData(key, data))
      if (context?.previousDetail)
        queryCache.setQueryData(todoKeys.detail(id), context.previousDetail)
    },

    onSettled: (_data, _error, { id }) => Promise.all([
      queryCache.invalidateQueries({ key: todoKeys.lists }),
      queryCache.invalidateQueries({
        key: todoKeys.detail(id),
        exact: true,
      }),
    ]),
  })
}

export function useDeleteTodo() {
  const queryCache = useQueryCache()
  return useMutation({
    mutation: (id: string) => todosApi.remove(id),
    onSuccess(_data, id) {
      queryCache.setQueriesData<Todo[]>({ key: todoKeys.lists }, list => list?.filter(todo => todo.id !== id) ?? [])
    },
    onSettled: () => queryCache.invalidateQueries({ key: todoKeys.lists }),
  })
}
