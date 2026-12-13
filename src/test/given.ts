import type { Payline, Stops } from '../contract/machine'
import { REEL_STRIPS, balanceRepository, machineStateRepository } from '../server'

export function givenBalance(balance: number) {
  balanceRepository.save(balance)
}

export function givenLastSpin(payline: Payline) {
  machineStateRepository.save({
    ...machineStateRepository.load(),
    restingStops: stopsShowing(payline),
  })
}

function stopsShowing(payline: Payline): Stops {
  const stops = REEL_STRIPS.map((strip, reel) => {
    const stop = strip.indexOf(payline[reel]!)
    if (stop === -1) throw new Error(`Reel ${reel + 1} has no ${payline[reel]}`)
    return stop
  })
  return [stops[0]!, stops[1]!, stops[2]!]
}
