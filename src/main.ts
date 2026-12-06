import { createApp } from 'vue'
import { installPlugins } from '@/app/plugins'
import { router } from '@/app/router'
import { detectLocale, setLocale } from '@/shared/i18n'
import App from './App.vue'
import '@/app/styles/main.css'

async function bootstrap() {
  // Statically replaced at build time -> the whole mock layer is tree-shaken from prod builds.
  if (import.meta.env.VITE_ENABLE_MOCKS === 'true') {
    const { startMockWorker } = await import('@/mocks/browser')
    await startMockWorker()
  }

  const app = createApp(App)
  installPlugins(app)

  // Load the user's locale before the first render to avoid a flash of the source language.
  await setLocale(detectLocale())
  await router.isReady()

  app.mount('#app')
}

bootstrap()
