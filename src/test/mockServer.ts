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
let nextSpinLatencyMs = 0

const isSpin = (request: Request) =>
  request.method === 'POST' && new URL(request.url).pathname === apiPaths.spins

export const scriptedNetwork: Network & {
  failNextSpin(): void
  delayNextSpin(ms: number): void
  reset(): void
} = {
  latencyMs: (request) => {
    if (!isSpin(request)) return 0
    const latency = nextSpinLatencyMs
    nextSpinLatencyMs = 0
    return latency
  },
  fails: (request) => {
    if (!isSpin(request) || !nextSpinFails) return false
    nextSpinFails = false
    return true
  },
  failNextSpin: () => {
    nextSpinFails = true
  },
  delayNextSpin: (ms) => {
    nextSpinLatencyMs = ms
  },
  reset: () => {
    nextSpinFails = false
    nextSpinLatencyMs = 0
  },
}

export const mockServer = createMockServer({
  storage: localStorage,
  random: scriptedRandom,
  network: scriptedNetwork,
})

export const server = setupServer(...mockServer.handlers)
