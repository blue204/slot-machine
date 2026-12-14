import { z } from 'zod'

export const ResetResultSchema = z.object({
  balance: z.number().nonnegative(),
  jackpot: z.number().nonnegative(),
})

export type ResetResult = z.infer<typeof ResetResultSchema>
