<script setup lang="ts">
import type { Todo } from '../schemas/todo.schema'
import { useI18n } from 'vue-i18n'
import IconTrash from '~icons/lucide/trash-2'
import { Button } from '@/shared/ui'

const props = defineProps<{ todo: Todo }>()
const emit = defineEmits<{ toggle: [], remove: [] }>()

const { t, d } = useI18n()
</script>

<template>
  <li class="group flex items-center gap-3 px-4 py-3">
    <input
      :id="`todo-${props.todo.id}`"
      type="checkbox"
      class="size-4 accent-primary"
      :checked="props.todo.completed"
      @change="emit('toggle')"
    >
    <div class="min-w-0 flex-1">
      <RouterLink
        :to="{ name: '/todos/[id]', params: { id: props.todo.id } }"
        class="block truncate font-medium hover:underline"
        :class="{ 'text-muted-foreground line-through': props.todo.completed }"
      >
        {{ props.todo.title }}
      </RouterLink>
      <p class="text-xs text-muted-foreground">
        {{ d(props.todo.createdAt, 'short') }}
      </p>
    </div>
    <Button
      variant="ghost"
      size="icon"
      class="opacity-60 group-hover:opacity-100 focus-visible:opacity-100"
      :aria-label="t('common.delete')"
      @click="emit('remove')"
    >
      <IconTrash />
    </Button>
  </li>
</template>
