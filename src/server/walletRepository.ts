import { type Wallet, WalletSchema } from '../contract/wallet'
import { readJson } from './storage'

const KEY = 'lucky-reels:wallet'

export const NEW_WALLET: Wallet = { balance: 1000, jackpot: 10_000 }

export type WalletRepository = ReturnType<typeof createWalletRepository>

export function createWalletRepository(storage: Storage) {
  return {
    load(): Wallet {
      const stored = WalletSchema.safeParse(readJson(storage, KEY))
      return stored.success ? stored.data : NEW_WALLET
    },
    save(wallet: Wallet) {
      storage.setItem(KEY, JSON.stringify(wallet))
    },
  }
}
