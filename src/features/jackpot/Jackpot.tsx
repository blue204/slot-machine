import { useId } from 'react'
import { useGetMachineQuery } from '../../app/api'
import { formatJackpot } from '../../app/format'
import styles from './Jackpot.module.css'

export function Jackpot() {
  const { data } = useGetMachineQuery(undefined)
  const labelId = useId()

  return (
    <div className={styles.jackpot}>
      <span id={labelId} className={styles.label}>
        Progressive jackpot
      </span>
      <output aria-labelledby={labelId} className={styles.amount}>
        {data ? formatJackpot(data.jackpot) : '…'}
      </output>
    </div>
  )
}
