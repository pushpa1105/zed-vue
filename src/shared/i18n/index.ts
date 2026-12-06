import type { DefineLocaleMessage } from 'vue-i18n'
import type { Locale } from './config'
import { useLocalStorage, usePreferredLanguages } from '@vueuse/core'
import { computed } from 'vue'
import { createI18n } from 'vue-i18n'
import { STORAGE_KEYS } from '@/shared/config/storage-keys'
import { getLocaleDirection, isSupportedLocale, SOURCE_LOCALE, SUPPORTED_LOCALES } from './config'
import { datetimeFormats, numberFormats } from './formats'
import { loadLocaleMessages, sourceMessages } from './messages'

export { getLocaleDirection, isSupportedLocale, SOURCE_LOCALE, SUPPORTED_LOCALES } from './config'
export type { Locale, TextDirection } from './config'

/**
 * Message keys are type-checked against the source locale (see src/types/i18n.d.ts).
 * Non-source locales are loaded lazily by `setLocale()`.
 */
export const i18n = createI18n<[DefineLocaleMessage], Locale, false>({
  legacy: false,
  locale: SOURCE_LOCALE,
  fallbackLocale: SOURCE_LOCALE,
  messages: { [SOURCE_LOCALE]: sourceMessages as DefineLocaleMessage } as Record<Locale, DefineLocaleMessage>,
  datetimeFormats,
  numberFormats,
  missingWarn: import.meta.env.DEV,
  fallbackWarn: false,
})

const loaded = new Set<Locale>([SOURCE_LOCALE])
const stored = useLocalStorage<string | null>(STORAGE_KEYS.locale, null)

/** Stored preference -> browser languages -> source locale. */
export function detectLocale(): Locale {
  if (isSupportedLocale(stored.value))
    return stored.value
  for (const tag of usePreferredLanguages().value) {
    const base = tag.split('-')[0]
    if (isSupportedLocale(base))
      return base
  }
  return SOURCE_LOCALE
}

/** Lazy-loads the locale's messages (once), switches to it and persists the choice. */
export async function setLocale(locale: Locale) {
  if (!loaded.has(locale)) {
    i18n.global.setLocaleMessage(locale, await loadLocaleMessages(locale) as never)
    loaded.add(locale)
  }
  i18n.global.locale.value = locale
  stored.value = locale
}

/** Reactive locale state for components. `<html lang dir>` is synced in App.vue via useHead. */
export function useLocale() {
  const locale = computed(() => i18n.global.locale.value as Locale)
  const direction = computed(() => getLocaleDirection(locale.value))
  return {
    locale,
    direction,
    locales: SUPPORTED_LOCALES,
    setLocale,
  }
}
