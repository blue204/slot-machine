import { expect, test } from 'vitest'
import { NEW_MACHINE_STATE } from './machineStateRepository'
import { matchPayline } from './payline'
import { REEL_STRIPS } from './reelStrips'

test('a new player sees a resting payline that matches no combination', () => {
  const [left, middle, right] = NEW_MACHINE_STATE.restingStops

  const payline = [REEL_STRIPS[0][left]!, REEL_STRIPS[1][middle]!, REEL_STRIPS[2][right]!] as const

  expect(matchPayline(payline)).toBeUndefined()
})
