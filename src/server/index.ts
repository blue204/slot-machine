import { createBalanceRepository } from './balanceRepository'
import { createGameService } from './gameService'
import { createHandlers } from './handlers'
import { createMachineStateRepository } from './machineStateRepository'

export { REEL_STRIPS } from './reelStrips'

export const balanceRepository = createBalanceRepository(localStorage)
export const machineStateRepository = createMachineStateRepository(localStorage)
export const gameService = createGameService(balanceRepository, machineStateRepository)
export const handlers = createHandlers(gameService)
