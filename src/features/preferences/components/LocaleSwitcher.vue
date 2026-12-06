<script setup lang="ts">
import type { Locale } from '@/shared/i18n'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import IconLanguages from '~icons/lucide/languages'
import { isSupportedLocale, useLocale } from '@/shared/i18n'
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/shared/ui'

const { t } = useI18n()
const { locale, locales, setLocale } = useLocale()

const model = computed({
  get: () => locale.value,
  set: (value: string) => isSupportedLocale(value) && setLocale(value as Locale),
})
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="ghost" size="icon" :aria-label="t('preferences.language')">
        <IconLanguages />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuRadioGroup v-model="model">
        <DropdownMenuRadioItem v-for="l in locales" :key="l.code" :value="l.code" :lang="l.code">
          {{ l.name }}
        </DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
