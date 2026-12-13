import type { Wallet } from '../contract/wallet'
import { NEW_WALLET, walletRepository } from '../server'

export function givenWallet(wallet: Partial<Wallet>) {
  walletRepository.save({ ...NEW_WALLET, ...wallet })
}
