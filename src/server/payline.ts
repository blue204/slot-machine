import type { Combination, Payline } from '../contract/machine'
import { PAYTABLE } from './paytable'

const count = (payline: Payline, combination: Combination) =>
  payline.filter((symbol) => symbol === combination.symbol).length

const matches = (payline: Payline, combination: Combination) =>
  count(payline, combination) === (combination.kind === 'three' ? 3 : 2)

export function matchPayline(payline: Payline): Combination | undefined {
  return PAYTABLE.find((combination) => matches(payline, combination))
}
