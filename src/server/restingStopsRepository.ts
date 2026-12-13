import { type Stops, StopsSchema } from '../contract/machine'
import { readJson } from './storage'

const KEY = 'lucky-reels:resting-stops'

export const DEFAULT_RESTING_STOPS: Stops = [0, 0, 0]

export type RestingStopsRepository = ReturnType<typeof createRestingStopsRepository>

export function createRestingStopsRepository(storage: Storage) {
  return {
    load(): Stops {
      const stored = StopsSchema.safeParse(readJson(storage, KEY))
      return stored.success ? stored.data : DEFAULT_RESTING_STOPS
    },
    save(stops: Stops) {
      storage.setItem(KEY, JSON.stringify(stops))
    },
  }
}
