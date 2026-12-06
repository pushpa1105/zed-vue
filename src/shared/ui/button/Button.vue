<script setup lang="ts">
import type { PrimitiveProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import type { ButtonVariants } from './variants'
import { Primitive } from 'reka-ui'
import { cn } from '@/shared/lib'
import Spinner from '../spinner/Spinner.vue'
import { buttonVariants } from './variants'

interface Props extends PrimitiveProps {
  variant?: ButtonVariants['variant']
  size?: ButtonVariants['size']
  loading?: boolean
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), { as: 'button' })
</script>

<template>
  <Primitive
    :as="as"
    :as-child="asChild"
    :class="cn(buttonVariants({ variant, size }), props.class)"
    :disabled="loading || undefined"
    :aria-busy="loading || undefined"
  >
    <Spinner v-if="loading" class="size-4" />
    <slot />
  </Primitive>
</template>
