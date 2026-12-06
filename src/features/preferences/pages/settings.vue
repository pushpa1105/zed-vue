<script setup lang="ts">
import type { ColorMode } from '@/shared/theme'
import { useI18n } from 'vue-i18n'
import IconMonitor from '~icons/lucide/monitor'
import IconMoon from '~icons/lucide/moon'
import IconSun from '~icons/lucide/sun'
import { useLocale } from '@/shared/i18n'
import { cn } from '@/shared/lib'
import { useTheme } from '@/shared/theme'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui'

definePage({
  meta: { titleKey: 'preferences.title' },
})

const { t } = useI18n()
const { mode, accent, accents } = useTheme()
const { locale, locales, setLocale } = useLocale()

const modes: { value: ColorMode, icon: typeof IconSun }[] = [
  { value: 'light', icon: IconSun },
  { value: 'dark', icon: IconMoon },
  { value: 'auto', icon: IconMonitor },
]

function optionClass(active: boolean) {
  return cn(
    'flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium transition-colors hover:bg-accent',
    'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
    active && 'border-primary ring-1 ring-primary',
  )
}
</script>

<template>
  <div class="mx-auto grid max-w-2xl gap-6">
    <h1 class="text-3xl font-bold tracking-tight">
      {{ t('preferences.title') }}
    </h1>

    <Card>
      <CardHeader>
        <CardTitle as="h2">
          {{ t('preferences.appearance') }}
        </CardTitle>
        <CardDescription>{{ t('preferences.appearanceHint') }}</CardDescription>
      </CardHeader>
      <CardContent class="grid gap-6">
        <fieldset class="grid gap-3">
          <legend class="mb-3 text-sm font-medium">
            {{ t('preferences.colorMode') }}
          </legend>
          <div class="grid grid-cols-3 gap-2">
            <label v-for="m in modes" :key="m.value" :class="optionClass(mode === m.value)">
              <input v-model="mode" type="radio" name="color-mode" :value="m.value" class="sr-only">
              <component :is="m.icon" class="size-4" />
              {{ t(`preferences.modes.${m.value}`) }}
            </label>
          </div>
        </fieldset>

        <fieldset class="grid gap-3">
          <legend class="mb-3 text-sm font-medium">
            {{ t('preferences.accent') }}
          </legend>
          <div class="flex flex-wrap gap-3">
            <label
              v-for="a in accents"
              :key="a"
              :data-accent="a"
              :title="a"
              :class="cn(
                'size-9 cursor-pointer rounded-full bg-primary ring-offset-2 ring-offset-background transition',
                'has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                accent === a && 'ring-2 ring-foreground',
              )"
            >
              <input v-model="accent" type="radio" name="accent" :value="a" class="sr-only" :aria-label="a">
            </label>
          </div>
        </fieldset>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle as="h2">
          {{ t('preferences.language') }}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <label v-for="l in locales" :key="l.code" :class="optionClass(locale === l.code)" :lang="l.code">
            <input type="radio" name="locale" :value="l.code" :checked="locale === l.code" class="sr-only" @change="setLocale(l.code)">
            {{ l.name }}
          </label>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
