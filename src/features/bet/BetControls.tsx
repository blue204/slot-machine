import { useEffect, useEffectEvent, useId } from 'react'
import { isTextEntry } from '../../app/keyboard'
import styles from './BetControls.module.css'
import { useBet } from './useBet'

const STEP_KEYS: Record<string, 'increase' | 'decrease'> = {
  ArrowUp: 'increase',
  ArrowRight: 'increase',
  ArrowDown: 'decrease',
  ArrowLeft: 'decrease',
}

export function BetControls() {
  const { bet, canDecrease, canIncrease, decrease, increase, max } = useBet()
  const labelId = useId()

  const onStepKey = useEffectEvent((direction: 'increase' | 'decrease') =>
    direction === 'increase' ? increase() : decrease(),
  )

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const direction = STEP_KEYS[event.key]
      if (!direction || isTextEntry(event.target)) return
      event.preventDefault()
      onStepKey(direction)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className={styles.bet}>
      <span id={labelId} className={styles.label}>
        Bet
      </span>
      <div className={styles.row}>
        <button
          type="button"
          className={styles.step}
          aria-label="Decrease bet"
          disabled={!canDecrease}
          onClick={decrease}
        >
          −
        </button>
        <output aria-labelledby={labelId} className={styles.amount}>
          {bet}
        </output>
        <button
          type="button"
          className={styles.step}
          aria-label="Increase bet"
          disabled={!canIncrease}
          onClick={increase}
        >
          +
        </button>
        <button
          type="button"
          className={styles.max}
          aria-label="Max bet"
          disabled={!canIncrease}
          onClick={max}
        >
          Max
        </button>
      </div>
    </div>
  )
}
