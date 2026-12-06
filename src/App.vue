<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import AppErrorBoundary from '@/app/components/AppErrorBoundary.vue'
import NavigationProgress from '@/app/components/NavigationProgress.vue'
import { layouts } from '@/app/layouts'
import { env } from '@/shared/config'
import { useLocale } from '@/shared/i18n'
import { useTheme } from '@/shared/theme'
import { Toaster } from '@/shared/ui'
import 'vue-sonner/style.css'

const route = useRoute()
const { t, te } = useI18n()
const { locale, direction } = useLocale()
const { isDark } = useTheme()

const layout = computed(() => layouts[route.meta.layout ?? 'default'])

useHead({
  htmlAttrs: { lang: locale, dir: direction },
  title: () => (route.meta.titleKey && te(route.meta.titleKey)
    ? t(route.meta.titleKey)
    : undefined),
  titleTemplate: title => (title
    ? `${title} · ${env.APP_NAME}`
    : env.APP_NAME),
})
</script>

<template>
  <NavigationProgress />
  <component :is="layout">
    <RouterView v-slot="{ Component, route: viewRoute }">
      <AppErrorBoundary :reset-key="viewRoute.path">
        <component :is="Component" />
      </AppErrorBoundary>
    </RouterView>
  </component>
  <Toaster :theme="isDark ? 'dark' : 'light'" :dir="direction" rich-colors close-button position="bottom-right" />
</template>
