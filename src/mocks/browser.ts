import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

/**
 * Browser mock API. Only loaded when VITE_ENABLE_MOCKS=true – the dynamic import in
 * main.ts is statically eliminated from production builds otherwise.
 */
export async function startMockWorker() {
  const worker = setupWorker(...handlers)
  await worker.start({
    onUnhandledFrame: 'bypass',
    quiet: !import.meta.env.DEV,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  })
}
