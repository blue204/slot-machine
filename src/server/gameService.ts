import type { Balance } from '../contract/balance'
import type { Machine } from '../contract/machine'
import type { BalanceRepository } from './balanceRepository'
import type { MachineStateRepository } from './machineStateRepository'
import { BET_LADDER, PAYTABLE } from './paytable'
import { REEL_STRIPS } from './reelStrips'

export type GameService = ReturnType<typeof createGameService>

export function createGameService(
  balances: BalanceRepository,
  machineState: MachineStateRepository,
) {
  return {
    getMachine: (): Machine => ({
      reelStrips: [...REEL_STRIPS],
      paytable: PAYTABLE,
      betLadder: BET_LADDER,
      ...machineState.load(),
    }),
    getBalance: (): Balance => ({ balance: balances.load() }),
  }
}
