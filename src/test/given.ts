import type { Payline, Stops } from '../contract/machine'
import { REEL_STRIPS } from '../server'
import { mockServer, scriptedNetwork, scriptedRandom } from './mockServer'

export function givenBalance(balance: number) {
  mockServer.balanceRepository.save(balance)
}

export function givenLastSpin(payline: Payline) {
  const state = mockServer.machineStateRepository.load()
  mockServer.machineStateRepository.save({ ...state, restingStops: stopsShowing(payline) })
}

export function givenNextSpin(payline: Payline) {
  scriptedRandom.queue(stopsShowing(payline))
}

export function givenNextSpinFails() {
  scriptedNetwork.failNextSpin()
}

export function givenNextSpinIsSlow(latencyMs: number) {
  scriptedNetwork.delayNextSpin(latencyMs)
}

export function stopsShowing(payline: Payline): Stops {
  const stops = REEL_STRIPS.map((strip, reel) => {
    const stop = strip.indexOf(payline[reel]!)
    if (stop === -1) throw new Error(`Reel ${reel + 1} has no ${payline[reel]}`)
    return stop
  })
  return [stops[0]!, stops[1]!, stops[2]!]
}

export function givenJackpot(jackpot: number) {
  const state = mockServer.machineStateRepository.load()
  mockServer.machineStateRepository.save({ ...state, jackpot })
}
