import { createBalanceRepository } from './balanceRepository'
import { createGameService } from './gameService'
import { createHandlers } from './handlers'
import { createMachineStateRepository } from './machineStateRepository'
import type { Network } from './network'
import type { RandomSource } from './random'

export { REEL_STRIPS } from './reelStrips'
export type { Network } from './network'
export type { RandomSource } from './random'

export function createMockServer({
  storage,
  random,
  network,
}: {
  storage: Storage
  random: RandomSource
  network: Network
}) {
  const balanceRepository = createBalanceRepository(storage)
  const machineStateRepository = createMachineStateRepository(storage)
  const game = createGameService({
    balances: balanceRepository,
    machineState: machineStateRepository,
    random,
  })
  return { balanceRepository, machineStateRepository, handlers: createHandlers(game, network) }
}
