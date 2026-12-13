import type { Machine } from '../contract/machine'
import { BET_LADDER, PAYTABLE } from './paytable'
import { REEL_STRIPS } from './reelStrips'
import type { RestingStopsRepository } from './restingStopsRepository'
import type { WalletRepository } from './walletRepository'

export type GameService = ReturnType<typeof createGameService>

export function createGameService(wallets: WalletRepository, restingStops: RestingStopsRepository) {
  return {
    getMachine: (): Machine => ({
      reelStrips: [...REEL_STRIPS],
      paytable: PAYTABLE,
      betLadder: BET_LADDER,
      restingStops: restingStops.load(),
    }),
    getWallet: () => wallets.load(),
  }
}
