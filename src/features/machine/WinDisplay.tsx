import { useLastSpin } from '../../app/api'
import { formatCredits } from '../../app/format'
import type { Combination } from '../../contract/machine'
import { SYMBOL_NAMES } from '../../contract/symbols'
import styles from './WinDisplay.module.css'

const describe = ({ kind, symbol }: Combination) =>
  kind === 'three' ? `3 × ${SYMBOL_NAMES[symbol]}` : `Any 2 ${SYMBOL_NAMES[symbol]}`

export function WinDisplay({ paytable }: { paytable: Combination[] }) {
  const [, { data: spin, isLoading }] = useLastSpin()
  const combination = paytable.find(({ id }) => id === spin?.combination)
  const shown = !isLoading && spin && combination ? { win: spin.win, combination } : undefined

  return (
    <div className={styles.display}>
      <span className={styles.label} aria-hidden>
        Win
      </span>
      <output aria-label="Win" className={styles.result}>
        {shown && (
          <>
            <span className={styles.amount}>{formatCredits(shown.win)}</span>{' '}
            <span className={styles.combination}>{describe(shown.combination)}, middle line</span>
          </>
        )}
      </output>
    </div>
  )
}
