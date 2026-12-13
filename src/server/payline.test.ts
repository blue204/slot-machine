import { expect, test } from 'vitest'
import { matchPayline } from './payline'

test('three matching symbols match their combination', () => {
  expect(matchPayline(['bell', 'bell', 'bell'])?.id).toBe('three-bell')
  expect(matchPayline(['lucky-7', 'lucky-7', 'lucky-7'])?.id).toBe('three-lucky-7')
})

test('exactly two Cherry anywhere on the payline match any 2 Cherry', () => {
  expect(matchPayline(['cherry', 'lemon', 'cherry'])?.id).toBe('any-two-cherry')
  expect(matchPayline(['plum', 'cherry', 'cherry'])?.id).toBe('any-two-cherry')
})

test('three Cherry match only the three Cherry combination', () => {
  expect(matchPayline(['cherry', 'cherry', 'cherry'])?.id).toBe('three-cherry')
})

test('mixed BARs and a single Cherry match nothing', () => {
  expect(matchPayline(['bar', 'double-bar', 'triple-bar'])).toBeUndefined()
  expect(matchPayline(['cherry', 'bell', 'bell'])).toBeUndefined()
})

test('combinations pay their multiplier', () => {
  expect(matchPayline(['triple-bar', 'triple-bar', 'triple-bar'])?.multiplier).toBe(50)
  expect(matchPayline(['orange', 'cherry', 'cherry'])?.multiplier).toBe(2)
})
