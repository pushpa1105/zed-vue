import type messages from './locales/en.json'

declare module 'vue-i18n' {
  export interface DefineLocaleMessage {
    preferences: typeof messages
  }
}
