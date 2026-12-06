export const SUPPORTED_LOCALES = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
] as const

export type Locale = (typeof SUPPORTED_LOCALES)[number]['code']
export type TextDirection = 'ltr' | 'rtl'

/**
 * The source locale: bundled eagerly, used as fallback and as the type source for message keys.
 * If you change it, also update the eager glob in ./messages.ts and src/types/i18n.d.ts.
 */
export const SOURCE_LOCALE = 'en' satisfies Locale

export function isSupportedLocale(value: unknown): value is Locale {
  return SUPPORTED_LOCALES.some(l => l.code === value)
}

export function getLocaleDirection(locale: Locale): TextDirection {
  return SUPPORTED_LOCALES.find(l => l.code === locale)?.dir ?? 'ltr'
}
