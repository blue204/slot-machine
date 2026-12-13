import { createBalanceRepository } from './balanceRepository'
import { createGameService } from './gameService'
import { createHandlers } from './handlers'
import { createMachineStateRepository } from './machineStateRepository'
import type { RandomSource } from './random'

export { REEL_STRIPS } from './reelStrips'
export type { RandomSource } from './random'

export function createMockServer({ storage, random }: { storage: Storage; random: RandomSource }) {
  const balanceRepository = createBalanceRepository(storage)
  const machineStateRepository = createMachineStateRepository(storage)
  const game = createGameService({
    balances: balanceRepository,
    machineState: machineStateRepository,
    random,
  })
  return { balanceRepository, machineStateRepository, handlers: createHandlers(game) }
}
