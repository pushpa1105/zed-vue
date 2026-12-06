/** In-memory mock database. Resets on page reload (browser) or via `resetTodos()` (tests). */
interface TodoRecord {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

function seed(): TodoRecord[] {
  return [
    {
      id: 't_1',
      title: 'Read docs/ARCHITECTURE.md',
      completed: true,
      createdAt: '2026-11-01T09:00:00.000Z',
    },
    {
      id: 't_2',
      title: 'Scaffold a feature with `pnpm new:feature`',
      completed: false,
      createdAt: '2026-11-02T10:30:00.000Z',
    },
    {
      id: 't_3',
      title: 'Replace mocks with the real API',
      completed: false,
      createdAt: '2026-11-03T14:15:00.000Z',
    },
  ]
}

let todos = seed()
let nextId = 100

export const todosDb = {
  all: () => todos,
  find: (id: string) => todos.find(todo => todo.id === id),
  insert(title: string) {
    const todo: TodoRecord = {
      id: `t_${nextId++}`,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    todos = [todo, ...todos]
    return todo
  },
  update(id: string, patch: Partial<Pick<TodoRecord, 'title' | 'completed'>>) {
    const todo = todosDb.find(id)
    if (todo)
      Object.assign(todo, patch)
    return todo
  },
  remove(id: string) {
    const before = todos.length
    todos = todos.filter(todo => todo.id !== id)
    return todos.length < before
  },
}

export function resetTodos() {
  todos = seed()
  nextId = 100
}
