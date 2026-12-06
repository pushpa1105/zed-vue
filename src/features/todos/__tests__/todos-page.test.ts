import { beforeEach, describe, expect, it, vi } from 'vitest'
import { mountWithApp } from '@/testing/mount'
import { resetTodos } from '../mocks/todos.db'
import TodosPage from '../pages/todos/index.vue'

describe('todos page', () => {
  beforeEach(() => resetTodos())

  it('renders todos from the API', async () => {
    const { wrapper } = await mountWithApp(TodosPage, { route: '/todos' })
    await vi.waitFor(() => expect(wrapper.findAll('li')).toHaveLength(3))
    expect(wrapper.text()).toContain('Read docs/ARCHITECTURE.md')
    expect(wrapper.text()).toContain('2 items left')
  })

  it('shows a translated validation error for short titles', async () => {
    const { wrapper } = await mountWithApp(TodosPage, { route: '/todos' })
    await wrapper.find('input[autocomplete="off"]').setValue('ab')
    await wrapper.find('form').trigger('submit')
    await vi.waitFor(() => expect(wrapper.find('form [role="alert"]').text()).toBe('Use at least 3 characters'))
  })

  it('creates a todo and refreshes the list', async () => {
    const { wrapper } = await mountWithApp(TodosPage, { route: '/todos' })
    await vi.waitFor(() => expect(wrapper.findAll('li')).toHaveLength(3))

    await wrapper.find('input[autocomplete="off"]').setValue('Write more tests')
    await wrapper.find('form').trigger('submit')

    await vi.waitFor(() => expect(wrapper.findAll('li')).toHaveLength(4))
    expect(wrapper.text()).toContain('Write more tests')
  })
})
