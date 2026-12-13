import type { Combination } from '../../contract/machine'
import { SYMBOL_NAMES } from '../../contract/symbols'

export const combinationName = ({ kind, symbol }: Combination) =>
  kind === 'three' ? `3 × ${SYMBOL_NAMES[symbol]}` : `Any 2 ${SYMBOL_NAMES[symbol]}`
