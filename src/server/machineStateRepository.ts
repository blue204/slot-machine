import { type MachineState, MachineStateSchema } from '../contract/machine'
import { JACKPOT_SEED } from './jackpot'
import { readJson } from './storage'

const KEY = 'lucky-reels:machine'

export const NEW_MACHINE_STATE: MachineState = { restingStops: [0, 0, 0], jackpot: JACKPOT_SEED }

export type MachineStateRepository = ReturnType<typeof createMachineStateRepository>

export function createMachineStateRepository(storage: Storage) {
  return {
    load(): MachineState {
      const stored = MachineStateSchema.safeParse(readJson(storage, KEY))
      return stored.success ? stored.data : NEW_MACHINE_STATE
    },
    save(state: MachineState) {
      storage.setItem(KEY, JSON.stringify(state))
    },
  }
}
