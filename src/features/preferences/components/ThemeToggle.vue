<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import IconMoon from '~icons/lucide/moon'
import IconSun from '~icons/lucide/sun'
import { useTheme } from '@/shared/theme'
import { Button } from '@/shared/ui'

const { t } = useI18n()
const { isDark, toggleDark } = useTheme()
</script>

<template>
  <Button variant="ghost" size="icon" :aria-label="t('preferences.toggleTheme')" @click="toggleDark">
    <IconMoon v-if="isDark" />
    <IconSun v-else />
  </Button>
</template>
