<script setup lang="ts">
import type { TodoFilter } from '../../schemas/todo.schema'
import { useQuery } from '@pinia/colada'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import IconListTodo from '~icons/lucide/list-todo'
import { Button, Card, EmptyState, Skeleton, toast } from '@/shared/ui'
import TodoCreateForm from '../../components/TodoCreateForm.vue'
import TodoItem from '../../components/TodoItem.vue'
import { todoListQuery, useDeleteTodo, useUpdateTodo } from '../../queries/todos.queries'
import { TODO_FILTERS } from '../../schemas/todo.schema'

definePage({
  meta: { requiresAuth: true, titleKey: 'todos.title' },
})

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

// Filter lives in the URL (?filter=active) -> shareable, survives reloads, works with back/forward.
const filter = computed<TodoFilter>({
  get: () => TODO_FILTERS.find(f => f === route.query.filter) ?? 'all',
  set: value => router.replace({
    query: {
      ...route.query,
      filter: value === 'all'
        ? undefined
        : value,
    },
  }),
})

const { data: todos, isPending, error, refetch } = useQuery(() => todoListQuery(filter.value))
const { mutate: updateTodo } = useUpdateTodo()
const { mutateAsync: deleteTodo } = useDeleteTodo()

const remaining = computed(() => todos.value?.filter(todo => !todo.completed).length ?? 0)

async function remove(id: string) {
  await deleteTodo(id)
  toast.success(t('todos.deleted'))
}
</script>

<template>
  <div class="mx-auto grid max-w-2xl gap-6">
    <header class="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">
          {{ t('todos.title') }}
        </h1>
        <p class="text-muted-foreground">
          {{ t('todos.remaining', remaining) }}
        </p>
      </div>
      <nav class="flex gap-1 rounded-lg bg-muted p-1" :aria-label="t('todos.filterLabel')">
        <Button
          v-for="f in TODO_FILTERS"
          :key="f"
          size="sm"
          :variant="filter === f ? 'default' : 'ghost'"
          :aria-pressed="filter === f"
          @click="filter = f"
        >
          {{ t(`todos.filters.${f}`) }}
        </Button>
      </nav>
    </header>

    <TodoCreateForm />

    <Card>
      <div v-if="isPending" class="grid gap-3 p-4" aria-busy="true">
        <Skeleton v-for="i in 3" :key="i" class="h-10" />
      </div>

      <div v-else-if="error" class="flex flex-col items-center gap-3 p-8 text-center" role="alert">
        <p class="text-destructive">
          {{ error.message }}
        </p>
        <Button variant="outline" @click="refetch()">
          {{ t('common.retry') }}
        </Button>
      </div>

      <EmptyState v-else-if="!todos?.length" :icon="IconListTodo" :title="t('todos.empty.title')" :description="t('todos.empty.body')" class="border-0" />

      <TransitionGroup v-else tag="ul" name="list" class="divide-y" aria-live="polite">
        <TodoItem
          v-for="todo in todos"
          :key="todo.id"
          :todo="todo"
          @toggle="updateTodo({ id: todo.id, patch: { completed: !todo.completed } })"
          @remove="remove(todo.id)"
        />
      </TransitionGroup>
    </Card>
  </div>
</template>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.2s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(-8px);
}
</style>
