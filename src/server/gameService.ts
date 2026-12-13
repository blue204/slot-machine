import type { Machine } from '../contract/machine'
import { BET_LADDER, PAYTABLE } from './paytable'
import { REEL_STRIPS } from './reelStrips'
import type { WalletRepository } from './walletRepository'

export type GameService = ReturnType<typeof createGameService>

export function createGameService(wallets: WalletRepository) {
  return {
    getMachine: (): Machine => ({
      reelStrips: [...REEL_STRIPS],
      paytable: PAYTABLE,
      betLadder: BET_LADDER,
    }),
    getWallet: () => wallets.load(),
  }
}
