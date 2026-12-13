import { z } from 'zod'
import { type SymbolId, SymbolIdSchema } from './symbols'

export const CombinationSchema = z.object({
  id: z.string(),
  kind: z.enum(['three', 'any-two']),
  symbol: SymbolIdSchema,
  multiplier: z.int().positive(),
})

export type Combination = z.infer<typeof CombinationSchema>

export const MachineSchema = z.object({
  reelStrips: z.tuple([z.array(SymbolIdSchema), z.array(SymbolIdSchema), z.array(SymbolIdSchema)]),
  paytable: z.array(CombinationSchema),
  betLadder: z.array(z.int().positive()),
})

export type Machine = z.infer<typeof MachineSchema>

export type Payline = readonly [SymbolId, SymbolId, SymbolId]
