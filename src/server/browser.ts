import { FetchInterceptor } from '@mswjs/interceptors/fetch'
import { setupWorker } from 'msw/browser'
import { InterceptorSource, defineNetwork } from 'msw/experimental'
import { createMockServer } from '.'
import { cryptoRandom } from './random'

const { handlers } = createMockServer({ storage: localStorage, random: cryptoRandom })

export async function startMockServer() {
  try {
    await setupWorker(...handlers).start({
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
      onUnhandledFrame: 'bypass',
      quiet: import.meta.env.PROD,
    })
  } catch {
    startInPageMockServer()
  }
}

function startInPageMockServer() {
  defineNetwork({
    sources: [new InterceptorSource({ interceptors: [new FetchInterceptor()] })],
    handlers,
    onUnhandledFrame: 'bypass',
  }).enable()
}
