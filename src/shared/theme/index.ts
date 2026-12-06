import { createSharedComposable, useColorMode, useLocalStorage } from '@vueuse/core'
import { computed, watchEffect } from 'vue'
import { STORAGE_KEYS } from '@/shared/config/storage-keys'

export const ACCENTS = [
  'indigo',
  'emerald',
  'rose',
  'amber',
  'sky',
] as const
export type Accent = (typeof ACCENTS)[number]
export type ColorMode = 'light' | 'dark' | 'auto'

/**
 * Theme state = color mode (light/dark/system) x accent palette.
 * Both are applied to <html> (`.dark` class, `data-accent` attr) and persisted.
 * The inline script in index.html applies them before first paint.
 * Token values live in src/app/styles/theme.css.
 */
export const useTheme = createSharedComposable(() => {
  const colorMode = useColorMode({
    storageKey: STORAGE_KEYS.colorMode,
    initialValue: 'auto',
    disableTransition: true,
  })

  const accent = useLocalStorage<Accent>(STORAGE_KEYS.accent, 'indigo')

  watchEffect(() => {
    document.documentElement.dataset.accent = accent.value
  })

  return {
    /** The user's choice, including 'auto'. */
    mode: computed<ColorMode>({
      get: () => colorMode.store.value,
      set: value => (colorMode.store.value = value),
    }),
    /** What is actually rendered right now. */
    isDark: computed(() => colorMode.state.value === 'dark'),
    accent,
    accents: ACCENTS,
    toggleDark: () => (colorMode.store.value = colorMode.state.value === 'dark'
      ? 'light'
      : 'dark'),
  }
})
