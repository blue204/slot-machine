import { expect, test } from 'vitest'
import type { Payline } from '../contract/machine'
import { stopsShowing } from '../test/given'
import { createBalanceRepository } from './balanceRepository'
import { createGameService } from './gameService'
import { createMachineStateRepository } from './machineStateRepository'

function gameLanding(payline: Payline, { balance = 1000, jackpot = 10_000 } = {}) {
  const balances = createBalanceRepository(localStorage)
  const machineState = createMachineStateRepository(localStorage)
  balances.save(balance)
  machineState.save({ restingStops: [0, 0, 0], jackpot })
  const random = { nextStops: () => stopsShowing(payline) }
  return createGameService({ balances, machineState, random })
}

test('a winning spin pays the multiplier times the bet', () => {
  const game = gameLanding(['bell', 'bell', 'bell'], { balance: 300 })

  const result = game.spin(5)

  expect(result).toMatchObject({ combination: 'three-bell', win: 100, balance: 395 })
})

test('a losing spin only takes the bet', () => {
  const game = gameLanding(['lemon', 'bell', 'plum'], { balance: 300 })

  expect(game.spin(5)).toMatchObject({ combination: null, win: 0, balance: 295 })
})

test('every spin feeds 1% of the bet to the progressive jackpot', () => {
  const game = gameLanding(['lemon', 'bell', 'plum'], { jackpot: 10_000 })

  expect(game.spin(5).jackpot).toBe(10_000.05)
})

test('the reels rest on the stops of the last spin', () => {
  const game = gameLanding(['cherry', 'lemon', 'cherry'])

  const { stops } = game.spin(5)

  expect(game.getMachine().restingStops).toEqual(stops)
  expect(stops).toEqual(stopsShowing(['cherry', 'lemon', 'cherry']))
})

test('a bet that is not on the bet ladder is rejected', () => {
  const game = gameLanding(['lemon', 'bell', 'plum'])

  expect(() => game.spin(3)).toThrow('Bet must be one of 1, 2, 5, 10, 25, 50, 100')
})

test('a bet above the balance is rejected and nothing changes', () => {
  const game = gameLanding(['bell', 'bell', 'bell'], { balance: 4 })

  expect(() => game.spin(5)).toThrow('Bet exceeds balance')
  expect(game.getBalance().balance).toBe(4)
})

test('3 × Lucky 7 at max bet pays the progressive jackpot and resets it to its seed', () => {
  const game = gameLanding(['lucky-7', 'lucky-7', 'lucky-7'], { balance: 500, jackpot: 12_345.67 })

  const result = game.spin(100)

  expect(result).toMatchObject({
    combination: 'three-lucky-7',
    jackpotWon: true,
    win: 12_346.67,
    balance: 12_746.67,
    jackpot: 10_000,
  })
  expect(game.getMachine().jackpot).toBe(10_000)
})

test('3 × Lucky 7 below max bet pays the ×100 win and keeps the jackpot growing', () => {
  const game = gameLanding(['lucky-7', 'lucky-7', 'lucky-7'], { balance: 500, jackpot: 12_345.67 })

  const result = game.spin(50)

  expect(result).toMatchObject({
    combination: 'three-lucky-7',
    jackpotWon: false,
    win: 5000,
    balance: 5450,
    jackpot: 12_346.17,
  })
})

test('a top-up below the smallest bet adds 1,000 credits', () => {
  const game = gameLanding(['lemon', 'bell', 'plum'], { balance: 0 })

  expect(game.topUp()).toEqual({ balance: 1000 })
  expect(game.getBalance().balance).toBe(1000)
})

test('a top-up at or above the smallest bet is refused and nothing changes', () => {
  const game = gameLanding(['lemon', 'bell', 'plum'], { balance: 1 })

  expect(() => game.topUp()).toThrow('Top up is only available below the smallest bet')
  expect(game.getBalance().balance).toBe(1)
})
