<script setup lang="ts">
import { env } from '@/shared/config'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t py-6 text-center text-sm text-muted-foreground">
    © {{ year }} {{ env.APP_NAME }}
  </footer>
</template>
