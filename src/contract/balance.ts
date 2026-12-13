import { z } from 'zod'

export const BalanceSchema = z.object({
  balance: z.number().nonnegative(),
})

export type Balance = z.infer<typeof BalanceSchema>
