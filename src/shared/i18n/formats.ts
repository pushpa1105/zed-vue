import type { DefineDateTimeFormat, DefineNumberFormat } from 'vue-i18n'
import type { Locale } from './config'

const datetime: DefineDateTimeFormat = {
  short: { year: 'numeric', month: 'short', day: 'numeric' },
  long: {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long',
    hour: 'numeric',
    minute: 'numeric',
  },
  time: { hour: 'numeric', minute: 'numeric' },
}

const number: DefineNumberFormat = {
  decimal: { style: 'decimal', maximumFractionDigits: 2 },
  percent: { style: 'percent', maximumFractionDigits: 1 },
  compact: { notation: 'compact' },
  currency: { style: 'currency', currency: 'USD' },
}

/** Named formats, typed in src/types/i18n.d.ts. Use with `d(date, 'short')` and `n(value, 'currency')`. */
export const datetimeFormats: Record<Locale, DefineDateTimeFormat> = { en: datetime, es: datetime, ar: datetime }
export const numberFormats: Record<Locale, DefineNumberFormat> = {
  en: number,
  es: {
    ...number,
    currency: { style: 'currency', currency: 'EUR' },
  },
  ar: number,
}
