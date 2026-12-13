import { FetchInterceptor } from '@mswjs/interceptors/fetch'
import { setupWorker } from 'msw/browser'
import { InterceptorSource, defineNetwork } from 'msw/experimental'
import { createMockServer } from '.'
import { simulatedNetwork } from './network'
import { cryptoRandom } from './random'

const failureRate = import.meta.env.DEV
  ? Number(new URLSearchParams(window.location.search).get('fail') ?? 0)
  : 0

const { handlers } = createMockServer({
  storage: localStorage,
  random: cryptoRandom,
  network: simulatedNetwork({ failureRate }),
})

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
