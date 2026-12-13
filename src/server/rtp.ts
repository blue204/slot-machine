import type { SymbolId } from '../contract/symbols'
import { matchPayline } from './payline'

type Strips = readonly [readonly SymbolId[], readonly SymbolId[], readonly SymbolId[]]

export function exactRtp([first, second, third]: Strips) {
  let paid = 0
  for (const a of first) {
    for (const b of second) {
      for (const c of third) {
        paid += matchPayline([a, b, c])?.multiplier ?? 0
      }
    }
  }
  return paid / (first.length * second.length * third.length)
}
