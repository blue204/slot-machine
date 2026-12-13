import { formatCredits } from '../../app/format'
import type { Combination } from '../../contract/machine'
import { combinationName } from '../symbols/combinationName'
import { useLandedSpin } from '../spin/useLandedSpin'
import styles from './WinDisplay.module.css'

export function WinDisplay({ paytable }: { paytable: Combination[] }) {
  const spin = useLandedSpin()
  const combination = paytable.find(({ id }) => id === spin?.combination)
  const shown = spin && combination ? { win: spin.win, combination } : undefined

  return (
    <div className={styles.display}>
      <span className={styles.label} aria-hidden>
        Win
      </span>
      <output aria-label="Win" className={styles.result}>
        {shown && (
          <>
            <span className={styles.amount}>{formatCredits(shown.win)}</span>{' '}
            <span className={styles.combination}>
              {combinationName(shown.combination)}, middle line
            </span>
          </>
        )}
      </output>
    </div>
  )
}
