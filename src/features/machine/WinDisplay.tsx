import { useLastSpin } from '../../app/api'
import { formatCredits } from '../../app/format'
import { useReducedMotion } from '../../app/useReducedMotion'
import type { Combination } from '../../contract/machine'
import { combinationName } from '../symbols/combinationName'
import { useLandedSpin } from '../spin/useLandedSpin'
import { useCountUp } from './useCountUp'
import styles from './WinDisplay.module.css'

export function WinDisplay({ paytable }: { paytable: Combination[] }) {
  const [, { requestId }] = useLastSpin()
  const spin = useLandedSpin()
  const reducedMotion = useReducedMotion()
  const combination = paytable.find(({ id }) => id === spin?.combination)
  const win = combination ? (spin?.win ?? 0) : 0
  const shown = useCountUp(win, !reducedMotion, requestId)

  return (
    <div className={styles.display}>
      <span className={styles.label} aria-hidden>
        Win
      </span>
      <output aria-label="Win" aria-busy={shown < win} className={styles.result}>
        {combination && (
          <>
            <span className={styles.amount}>{formatCredits(shown)}</span>{' '}
            <span className={styles.combination}>{combinationName(combination)}, middle line</span>
          </>
        )}
      </output>
    </div>
  )
}
