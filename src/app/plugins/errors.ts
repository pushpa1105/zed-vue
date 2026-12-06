import type { App } from 'vue'
import { logger } from '@/shared/lib'

/**
 * Last line of defence: anything not caught by an <AppErrorBoundary> or a try/catch ends up here.
 * Plug an error tracker in via `addLogReporter` (src/shared/lib/logger.ts).
 */
export function installErrorHandling(app: App) {
  app.config.errorHandler = (error, instance, info) => {
    logger.error(`Unhandled Vue error (${info})`, { error, component: instance?.$options.name })
  }

  if (import.meta.env.DEV) {
    app.config.warnHandler = (message, _instance, trace) => {
      logger.warn(message, trace)
    }
  }

  window.addEventListener('unhandledrejection', (event) => {
    logger.error('Unhandled promise rejection', event.reason)
  })
}
