import type { Balance } from '../contract/balance'
import type { Machine, Stops } from '../contract/machine'
import type { SpinResult } from '../contract/spin'
import type { ResetResult } from '../contract/reset'
import { type BalanceRepository, NEW_BALANCE } from './balanceRepository'
import { JACKPOT_SEED, feedJackpot, toCents } from './jackpot'
import type { MachineStateRepository } from './machineStateRepository'
import { matchPayline } from './payline'
import { BET_LADDER, PAYTABLE } from './paytable'
import type { RandomSource } from './random'
import { REEL_STRIPS } from './reelStrips'

export class SpinRejected extends Error {}

export class TopUpRejected extends Error {}

export const TOP_UP = 1000

export type GameService = ReturnType<typeof createGameService>

const MAX_BET = BET_LADDER.at(-1)

const JACKPOT_COMBINATION = 'three-lucky-7'

const STRIP_LENGTHS: Stops = [REEL_STRIPS[0].length, REEL_STRIPS[1].length, REEL_STRIPS[2].length]

export function createGameService({
  balances,
  machineState,
  random,
}: {
  balances: BalanceRepository
  machineState: MachineStateRepository
  random: RandomSource
}) {
  return {
    getMachine: (): Machine => ({
      reelStrips: [...REEL_STRIPS],
      paytable: PAYTABLE,
      betLadder: BET_LADDER,
      ...machineState.load(),
    }),

    getBalance: (): Balance => ({ balance: balances.load() }),

    topUp(): Balance {
      const balance = balances.load()
      if (balance >= Math.min(...BET_LADDER)) {
        throw new TopUpRejected('Top up is only available below the smallest bet')
      }
      balances.save(balance + TOP_UP)
      return { balance: balance + TOP_UP }
    },

    reset(): ResetResult {
      balances.save(NEW_BALANCE)
      machineState.save({ ...machineState.load(), jackpot: JACKPOT_SEED })
      return { balance: NEW_BALANCE, jackpot: JACKPOT_SEED }
    },

    spin(bet: number): SpinResult {
      if (!BET_LADDER.includes(bet)) {
        throw new SpinRejected(`Bet must be one of ${BET_LADDER.join(', ')}`)
      }
      const balanceBefore = balances.load()
      if (bet > balanceBefore) throw new SpinRejected('Bet exceeds balance')

      const stops = random.nextStops(STRIP_LENGTHS)
      const [left, middle, right] = stops
      const combination = matchPayline([
        REEL_STRIPS[0][left]!,
        REEL_STRIPS[1][middle]!,
        REEL_STRIPS[2][right]!,
      ])
      const fedJackpot = feedJackpot(machineState.load().jackpot, bet)
      const jackpotWon = combination?.id === JACKPOT_COMBINATION && bet === MAX_BET
      const win = jackpotWon ? fedJackpot : (combination?.multiplier ?? 0) * bet
      const balance = toCents(balanceBefore - bet + win)
      const jackpot = jackpotWon ? JACKPOT_SEED : fedJackpot

      balances.save(balance)
      machineState.save({ restingStops: stops, jackpot })

      return { stops, combination: combination?.id ?? null, win, balance, jackpot, jackpotWon }
    },
  }
}
