<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{ title: string, description?: string, icon?: Component }>()
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-10 text-center">
    <component :is="icon" v-if="icon" class="size-10 text-muted-foreground" aria-hidden="true" />
    <h3 class="text-lg font-semibold">
      {{ title }}
    </h3>
    <p v-if="description" class="max-w-sm text-sm text-muted-foreground">
      {{ description }}
    </p>
    <slot />
  </div>
</template>
