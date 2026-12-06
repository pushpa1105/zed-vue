<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/shared/lib'

const props = withDefaults(defineProps<{ class?: HTMLAttributes['class'], as?: string }>(), { as: 'h3' })
</script>

<template>
  <component :is="props.as" :class="cn('font-semibold leading-none tracking-tight', props.class)">
    <slot />
  </component>
</template>
