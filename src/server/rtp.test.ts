import { expect, test } from 'vitest'
import { JACKPOT_CONTRIBUTION } from './jackpot'
import { REEL_STRIPS } from './reelStrips'
import { exactRtp } from './rtp'

test('the machine pays back between 94% and 96% of bets over the long run', () => {
  const rtp = exactRtp(REEL_STRIPS) + JACKPOT_CONTRIBUTION

  expect(rtp).toBeGreaterThanOrEqual(0.94)
  expect(rtp).toBeLessThanOrEqual(0.96)
})

test('each reel strip has 32 stops of paying symbols and the Lemon filler only', () => {
  const allowed = new Set([
    'lucky-7',
    'triple-bar',
    'double-bar',
    'bar',
    'bell',
    'plum',
    'orange',
    'cherry',
    'lemon',
  ])

  for (const strip of REEL_STRIPS) {
    expect(strip).toHaveLength(32)
    expect(strip.every((symbol) => allowed.has(symbol))).toBe(true)
  }
})

test('an exact RTP is the average multiplier over every stop combination', () => {
  expect(exactRtp([['bell'], ['bell'], ['bell']])).toBe(20)
  expect(exactRtp([['bell', 'lemon'], ['bell'], ['bell']])).toBe(10)
})
