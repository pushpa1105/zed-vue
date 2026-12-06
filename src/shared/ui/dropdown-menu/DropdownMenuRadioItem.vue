<script setup lang="ts">
import { DropdownMenuItemIndicator, DropdownMenuRadioItem } from 'reka-ui'
import IconCheck from '~icons/lucide/check'

const props = defineProps<{ value: string }>()
</script>

<template>
  <DropdownMenuRadioItem
    :value="props.value"
    class="relative flex cursor-default select-none items-center rounded-sm py-1.5 pe-2 ps-8 text-sm outline-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground"
  >
    <span class="absolute start-2 flex size-4 items-center justify-center">
      <DropdownMenuItemIndicator>
        <IconCheck class="size-4" />
      </DropdownMenuItemIndicator>
    </span>
    <slot />
  </DropdownMenuRadioItem>
</template>
