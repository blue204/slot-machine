import { BalanceSchema } from '../contract/balance'
import { readJson } from './storage'

const KEY = 'lucky-reels:balance'

export const NEW_BALANCE = 1000

export type BalanceRepository = ReturnType<typeof createBalanceRepository>

export function createBalanceRepository(storage: Storage) {
  return {
    load(): number {
      const stored = BalanceSchema.safeParse(readJson(storage, KEY))
      return stored.success ? stored.data.balance : NEW_BALANCE
    },
    save(balance: number) {
      storage.setItem(KEY, JSON.stringify({ balance }))
    },
  }
}
