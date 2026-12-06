<script setup lang="ts">
import AppFooter from '../components/AppFooter.vue'
import AppHeader from '../components/AppHeader.vue'
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <AppHeader />
    <main id="main" tabindex="-1" class="container mx-auto flex-1 px-4 py-8 outline-none">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
