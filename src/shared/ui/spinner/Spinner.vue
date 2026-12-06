<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import IconLoader from '~icons/lucide/loader-circle'
import { cn } from '@/shared/lib'

const props = defineProps<{ class?: HTMLAttributes['class'] }>()
</script>

<template>
  <IconLoader role="status" aria-label="Loading" :class="cn('size-5 animate-spin', props.class)" />
</template>
