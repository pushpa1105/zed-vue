import type messages from '@/locales/en.json'

type GlobalMessages = typeof messages

/**
 * Type-safe message keys. The source locale (en) is the schema.
 * Each feature augments this interface with its own namespace in `features/<name>/i18n.d.ts`.
 */
declare module 'vue-i18n' {
  export interface DefineLocaleMessage extends GlobalMessages {}
  export interface DefineDateTimeFormat {
    short: Intl.DateTimeFormatOptions
    long: Intl.DateTimeFormatOptions
    time: Intl.DateTimeFormatOptions
  }
  export interface DefineNumberFormat {
    decimal: Intl.NumberFormatOptions
    percent: Intl.NumberFormatOptions
    compact: Intl.NumberFormatOptions
    currency: Intl.NumberFormatOptions
  }
}
