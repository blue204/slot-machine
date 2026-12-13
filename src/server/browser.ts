import { setupWorker } from 'msw/browser'
import { handlers } from '.'

export function startMockServer() {
  return setupWorker(...handlers).start({
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    onUnhandledFrame: 'bypass',
    quiet: import.meta.env.PROD,
  })
}
