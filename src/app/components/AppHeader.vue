<script setup lang="ts">
import { ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import IconMenu from '~icons/lucide/menu'
import logoUrl from '@/assets/logo.svg'
import { useAuthStore, UserMenu } from '@/features/auth'
import { LocaleSwitcher, ThemeToggle } from '@/features/preferences'
import { env } from '@/shared/config'
import { cn } from '@/shared/lib'
import { Button } from '@/shared/ui'

const { t } = useI18n()
const auth = useAuthStore()
const route = useRoute()
const mobileOpen = ref(false)

watch(() => route.path, () => (mobileOpen.value = false))

const links = [
  { to: '/', label: 'nav.home', auth: false },
  { to: '/dashboard', label: 'nav.dashboard', auth: true },
  { to: '/todos', label: 'nav.todos', auth: true },
  { to: '/settings', label: 'nav.settings', auth: false },
] as const

const linkClass = 'rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
</script>

<template>
  <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:shadow">
    {{ t('nav.skipToContent') }}
  </a>
  <header class="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="container mx-auto flex h-14 items-center gap-4 px-4">
      <RouterLink to="/" class="flex items-center gap-2 font-semibold">
        <img :src="logoUrl" alt="" class="size-7" width="28" height="28">
        <span>{{ env.APP_NAME }}</span>
      </RouterLink>

      <nav class="hidden items-center gap-1 md:flex" aria-label="Main">
        <template v-for="link in links" :key="link.to">
          <RouterLink
            v-if="!link.auth || auth.isAuthenticated"
            :to="link.to"
            :class="linkClass"
            exact-active-class="!text-foreground bg-accent"
          >
            {{ t(link.label) }}
          </RouterLink>
        </template>
      </nav>

      <div class="ms-auto flex items-center gap-1">
        <LocaleSwitcher />
        <ThemeToggle />
        <UserMenu />
        <Button
          variant="ghost"
          size="icon"
          class="md:hidden"
          :aria-label="t('nav.toggleMenu')"
          :aria-expanded="mobileOpen"
          aria-controls="mobile-nav"
          @click="mobileOpen = !mobileOpen"
        >
          <IconMenu />
        </Button>
      </div>
    </div>

    <nav v-show="mobileOpen" id="mobile-nav" :class="cn('border-t px-4 py-2 md:hidden')" aria-label="Mobile">
      <template v-for="link in links" :key="link.to">
        <RouterLink
          v-if="!link.auth || auth.isAuthenticated"
          :to="link.to"
          :class="cn(linkClass, 'block')"
          exact-active-class="!text-foreground bg-accent"
        >
          {{ t(link.label) }}
        </RouterLink>
      </template>
    </nav>
  </header>
</template>
