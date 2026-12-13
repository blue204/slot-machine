import type { WalletRepository } from './walletRepository'

export type GameService = ReturnType<typeof createGameService>

export function createGameService(wallets: WalletRepository) {
  return {
    getWallet: () => wallets.load(),
  }
}
