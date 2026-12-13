import { z } from 'zod'

export const WalletSchema = z.object({
  balance: z.int().nonnegative(),
  jackpot: z.number().nonnegative(),
})

export type Wallet = z.infer<typeof WalletSchema>
