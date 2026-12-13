import type { Machine } from '../../contract/machine'
import type { SpinResult } from '../../contract/spin'
import type { SoundEffect } from './sound'

export function landingEffect(
  machine: Machine,
  result: SpinResult,
  bet: number,
): SoundEffect | undefined {
  if (result.win === 0) return undefined
  const combination = machine.paytable.find(({ id }) => id === result.combination)
  const threeSevens = combination?.kind === 'three' && combination.symbol === 'lucky-7'
  return threeSevens && bet === machine.betLadder.at(-1) ? 'jackpot' : 'win'
}
