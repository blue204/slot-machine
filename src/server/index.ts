import { createGameService } from './gameService'
import { createHandlers } from './handlers'
import { createWalletRepository } from './walletRepository'

export { NEW_WALLET } from './walletRepository'

export const walletRepository = createWalletRepository(localStorage)
export const gameService = createGameService(walletRepository)
export const handlers = createHandlers(gameService)
