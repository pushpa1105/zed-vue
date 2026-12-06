<script setup lang="ts">
import type { Component } from 'vue'
import { Card, CardContent, CardHeader, Skeleton } from '@/shared/ui'

defineProps<{ label: string, value?: string, icon: Component, loading?: boolean }>()
</script>

<template>
  <Card>
    <CardHeader class="flex-row items-center justify-between pb-2">
      <h2 class="text-sm font-medium text-muted-foreground">
        {{ label }}
      </h2>
      <component :is="icon" class="size-4 text-muted-foreground" aria-hidden="true" />
    </CardHeader>
    <CardContent>
      <Skeleton v-if="loading" class="h-8 w-24" />
      <p v-else class="text-2xl font-bold tabular-nums">
        {{ value }}
      </p>
    </CardContent>
  </Card>
</template>
