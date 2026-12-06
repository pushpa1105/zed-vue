/**
 * Public API of the `auth` feature. Other features and the app shell may ONLY import from here
 * (enforced by ESLint). Everything else in this folder is private.
 */
export { default as UserMenu } from './components/UserMenu.vue'
export type { User } from './schemas/auth.schema'
export { useAuthStore } from './stores/auth.store'
