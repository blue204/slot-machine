import { createGameService } from './gameService'
import { createHandlers } from './handlers'
import { createRestingStopsRepository } from './restingStopsRepository'
import { createWalletRepository } from './walletRepository'

export { NEW_WALLET } from './walletRepository'
export { REEL_STRIPS } from './reelStrips'

export const walletRepository = createWalletRepository(localStorage)
export const restingStopsRepository = createRestingStopsRepository(localStorage)
export const gameService = createGameService(walletRepository, restingStopsRepository)
export const handlers = createHandlers(gameService)
