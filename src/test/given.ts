import type { Payline, Stops } from '../contract/machine'
import type { Wallet } from '../contract/wallet'
import { NEW_WALLET, REEL_STRIPS, restingStopsRepository, walletRepository } from '../server'

export function givenWallet(wallet: Partial<Wallet>) {
  walletRepository.save({ ...NEW_WALLET, ...wallet })
}

export function givenLastSpin(payline: Payline) {
  restingStopsRepository.save(stopsShowing(payline))
}

function stopsShowing(payline: Payline): Stops {
  const stops = REEL_STRIPS.map((strip, reel) => {
    const stop = strip.indexOf(payline[reel]!)
    if (stop === -1) throw new Error(`Reel ${reel + 1} has no ${payline[reel]}`)
    return stop
  })
  return [stops[0]!, stops[1]!, stops[2]!]
}
