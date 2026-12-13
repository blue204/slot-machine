import { useId } from 'react'
import { useGetWalletQuery } from '../../app/api'
import { formatCredits } from '../../app/format'
import styles from './Balance.module.css'

export function Balance() {
  const { data: wallet } = useGetWalletQuery(undefined)
  const labelId = useId()

  return (
    <div className={styles.balance}>
      <span id={labelId} className={styles.label}>
        Balance
      </span>
      <output aria-labelledby={labelId} className={styles.amount}>
        {wallet ? formatCredits(wallet.balance) : '…'}
      </output>
    </div>
  )
}
