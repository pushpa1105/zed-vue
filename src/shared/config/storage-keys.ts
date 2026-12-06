/**
 * Every localStorage key the app uses, in one place, namespaced to avoid collisions.
 * `colorMode` and `accent` are also read by the inline script in index.html – keep them in sync.
 */
export const STORAGE_KEYS = {
  colorMode: 'zed:color-mode',
  accent: 'zed:accent',
  locale: 'zed:locale',
  authToken: 'zed:auth-token',
} as const
