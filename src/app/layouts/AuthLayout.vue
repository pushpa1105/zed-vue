<script setup lang="ts">
import logoUrl from '@/assets/logo.svg'
import { LocaleSwitcher, ThemeToggle } from '@/features/preferences'
import { env } from '@/shared/config'
</script>

<template>
  <div class="relative flex min-h-dvh flex-col items-center justify-center gap-8 bg-muted/40 p-4">
    <div class="absolute end-4 top-4 flex gap-1">
      <LocaleSwitcher />
      <ThemeToggle />
    </div>
    <RouterLink to="/" class="flex items-center gap-2 text-lg font-semibold">
      <img :src="logoUrl" alt="" class="size-8" width="32" height="32">
      {{ env.APP_NAME }}
    </RouterLink>
    <main id="main" class="flex w-full justify-center">
      <slot />
    </main>
  </div>
</template>
