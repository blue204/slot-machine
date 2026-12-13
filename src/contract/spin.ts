import { z } from 'zod'
import { StopsSchema } from './machine'

export const SpinRequestSchema = z.object({
  bet: z.int().positive(),
})

export type SpinRequest = z.infer<typeof SpinRequestSchema>

export const SpinResultSchema = z.object({
  stops: StopsSchema,
  combination: z.string().nullable(),
  win: z.number().nonnegative(),
  balance: z.number().nonnegative(),
  jackpot: z.number().nonnegative(),
  jackpotWon: z.boolean(),
})

export type SpinResult = z.infer<typeof SpinResultSchema>
