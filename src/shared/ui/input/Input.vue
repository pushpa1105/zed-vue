<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/shared/lib'

defineOptions({ inheritAttrs: false })
const props = defineProps<{ class?: HTMLAttributes['class'], invalid?: boolean }>()
const model = defineModel<string | number>()
</script>

<template>
  <input
    v-model="model"
    v-bind="$attrs"
    :aria-invalid="invalid || undefined"
    :class="cn(
      'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors',
      'placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      'disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive',
      props.class,
    )"
  >
</template>
