import { setupServer } from 'msw/node'
import type { Stops } from '../contract/machine'
import { type RandomSource, createMockServer } from '../server'
import { cryptoRandom } from '../server/random'

const queuedStops: Stops[] = []

export const scriptedRandom: RandomSource & { queue(stops: Stops): void; reset(): void } = {
  nextStops: (lengths) => queuedStops.shift() ?? cryptoRandom.nextStops(lengths),
  queue: (stops) => queuedStops.push(stops),
  reset: () => queuedStops.splice(0),
}

export const mockServer = createMockServer({ storage: localStorage, random: scriptedRandom })

export const server = setupServer(...mockServer.handlers)
