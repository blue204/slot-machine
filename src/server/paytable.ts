import type { Combination } from '../contract/machine'
import type { SymbolId } from '../contract/symbols'

const three = (symbol: SymbolId, multiplier: number): Combination => ({
  id: `three-${symbol}`,
  kind: 'three',
  symbol,
  multiplier,
})

export const PAYTABLE: Combination[] = [
  three('lucky-7', 100),
  three('triple-bar', 50),
  three('double-bar', 25),
  three('bell', 20),
  three('bar', 10),
  three('plum', 8),
  three('orange', 6),
  three('cherry', 5),
  { id: 'any-two-cherry', kind: 'any-two', symbol: 'cherry', multiplier: 2 },
]

export const BET_LADDER = [1, 2, 5, 10, 25, 50, 100]
