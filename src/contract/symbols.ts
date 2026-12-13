import { z } from 'zod'

export const SYMBOL_IDS = [
  'cherry',
  'lemon',
  'orange',
  'plum',
  'watermelon',
  'grapes',
  'bar',
  'double-bar',
  'triple-bar',
  'lucky-7',
  'bell',
  'horseshoe',
  'diamond',
  'star',
  'four-leaf-clover',
  'heart',
] as const

export const SymbolIdSchema = z.enum(SYMBOL_IDS)

export type SymbolId = z.infer<typeof SymbolIdSchema>

export const SYMBOL_NAMES: Record<SymbolId, string> = {
  cherry: 'Cherry',
  lemon: 'Lemon',
  orange: 'Orange',
  plum: 'Plum',
  watermelon: 'Watermelon',
  grapes: 'Grapes',
  bar: 'BAR',
  'double-bar': 'Double BAR',
  'triple-bar': 'Triple BAR',
  'lucky-7': 'Lucky 7',
  bell: 'Bell',
  horseshoe: 'Horseshoe',
  diamond: 'Diamond',
  star: 'Star',
  'four-leaf-clover': 'Four-leaf clover',
  heart: 'Heart',
}
