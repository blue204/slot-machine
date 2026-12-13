import { setupServer } from 'msw/node'
import { apiPaths } from '../contract/api'
import type { Stops } from '../contract/machine'
import { type Network, type RandomSource, createMockServer } from '../server'
import { cryptoRandom } from '../server/random'

const queuedStops: Stops[] = []

export const scriptedRandom: RandomSource & { queue(stops: Stops): void; reset(): void } = {
  nextStops: (lengths) => queuedStops.shift() ?? cryptoRandom.nextStops(lengths),
  queue: (stops) => queuedStops.push(stops),
  reset: () => queuedStops.splice(0),
}

let nextSpinFails = false

export const scriptedNetwork: Network & { failNextSpin(): void; reset(): void } = {
  latencyMs: () => 0,
  fails: (request) => {
    const isSpin = request.method === 'POST' && new URL(request.url).pathname === apiPaths.spins
    if (!isSpin || !nextSpinFails) return false
    nextSpinFails = false
    return true
  },
  failNextSpin: () => {
    nextSpinFails = true
  },
  reset: () => {
    nextSpinFails = false
  },
}

export const mockServer = createMockServer({
  storage: localStorage,
  random: scriptedRandom,
  network: scriptedNetwork,
})

export const server = setupServer(...mockServer.handlers)
