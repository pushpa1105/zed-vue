<script setup lang="ts">
import { useQuery } from '@pinia/colada'
import { useHead } from '@unhead/vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import IconArrowLeft from '~icons/lucide/arrow-left'
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Dialog, Skeleton, toast } from '@/shared/ui'
import { todoDetailQuery, useDeleteTodo, useUpdateTodo } from '../../queries/todos.queries'

definePage({
  meta: { requiresAuth: true },
})

const { t, d } = useI18n()
// Typed by the route name: `params.id` is a string here.
const route = useRoute('/todos/[id]')
const router = useRouter()

const { data: todo, isPending, error } = useQuery(() => todoDetailQuery(route.params.id))
const { mutate: updateTodo, isLoading: isUpdating } = useUpdateTodo()
const { mutateAsync: deleteTodo, isLoading: isDeleting } = useDeleteTodo()

const confirmOpen = ref(false)

async function confirmDelete() {
  await deleteTodo(route.params.id)
  confirmOpen.value = false
  toast.success(t('todos.deleted'))
  await router.replace('/todos')
}

useHead({
  title: () => todo.value?.title ?? t('todos.title'),
})
</script>

<template>
  <div class="mx-auto grid max-w-2xl gap-4">
    <Button variant="ghost" as-child class="w-fit">
      <RouterLink to="/todos">
        <IconArrowLeft class="rtl:rotate-180" /> {{ t('common.back') }}
      </RouterLink>
    </Button>

    <Card v-if="isPending">
      <CardHeader><Skeleton class="h-7 w-2/3" /></CardHeader>
      <CardContent><Skeleton class="h-5 w-1/3" /></CardContent>
    </Card>

    <Card v-else-if="error" role="alert">
      <CardHeader>
        <CardTitle>{{ t('errors.notFound') }}</CardTitle>
      </CardHeader>
    </Card>

    <Card v-else-if="todo">
      <CardHeader class="flex-row items-start justify-between gap-4">
        <div class="grid gap-2">
          <CardTitle as="h1" class="text-2xl">
            {{ todo.title }}
          </CardTitle>
          <p class="text-sm text-muted-foreground">
            {{ t('todos.createdAt', { date: d(todo.createdAt, 'long') }) }}
          </p>
        </div>
        <Badge :variant="todo.completed ? 'success' : 'secondary'">
          {{ todo.completed ? t('todos.filters.completed') : t('todos.filters.active') }}
        </Badge>
      </CardHeader>
      <CardContent class="flex flex-wrap gap-2">
        <Button variant="outline" :loading="isUpdating" @click="updateTodo({ id: todo.id, patch: { completed: !todo.completed } })">
          {{ todo.completed ? t('todos.markActive') : t('todos.markCompleted') }}
        </Button>

        <Dialog v-model:open="confirmOpen" :title="t('todos.deleteConfirm.title')" :description="t('todos.deleteConfirm.body')">
          <template #trigger>
            <Button variant="destructive">
              {{ t('common.delete') }}
            </Button>
          </template>
          <template #footer>
            <Button variant="outline" @click="confirmOpen = false">
              {{ t('common.cancel') }}
            </Button>
            <Button variant="destructive" :loading="isDeleting" @click="confirmDelete">
              {{ t('common.delete') }}
            </Button>
          </template>
        </Dialog>
      </CardContent>
    </Card>
  </div>
</template>
