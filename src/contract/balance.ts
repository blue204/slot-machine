import { z } from 'zod'

export const BalanceSchema = z.object({
  balance: z.int().nonnegative(),
})

export type Balance = z.infer<typeof BalanceSchema>
