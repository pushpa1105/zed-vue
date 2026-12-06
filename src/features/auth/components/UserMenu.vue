<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import IconLogIn from '~icons/lucide/log-in'
import IconLogOut from '~icons/lucide/log-out'
import IconSettings from '~icons/lucide/settings'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/shared/ui'
import { useAuthStore } from '../stores/auth.store'

const { t } = useI18n()
const auth = useAuthStore()
const router = useRouter()

const initials = computed(() =>
  (auth.user?.name ?? '?').split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase(),
)

async function logout() {
  await auth.logout()
  await router.push('/login')
}
</script>

<template>
  <DropdownMenu v-if="auth.isAuthenticated">
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" class="rounded-full" :aria-label="t('auth.account')">
        <span class="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
          {{ initials }}
        </span>
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-56">
      <DropdownMenuLabel class="px-2 py-1.5">
        <p class="text-sm font-medium">
          {{ auth.user?.name }}
        </p>
        <p class="truncate text-xs text-muted-foreground">
          {{ auth.user?.email }}
        </p>
      </DropdownMenuLabel>
      <DropdownMenuSeparator class="-mx-1 my-1 h-px bg-border" />
      <DropdownMenuItem @select="router.push('/settings')">
        <IconSettings /> {{ t('nav.settings') }}
      </DropdownMenuItem>
      <DropdownMenuItem @select="logout">
        <IconLogOut /> {{ t('auth.signOut') }}
      </DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>

  <Button v-else as-child size="sm">
    <RouterLink to="/login">
      <IconLogIn /> {{ t('auth.signIn') }}
    </RouterLink>
  </Button>
</template>
