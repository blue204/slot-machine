import { useEffect, useId, useRef, useState } from 'react'
import { formatJackpot } from '../../app/format'
import { useReducedMotion } from '../../app/useReducedMotion'
import type { SpinResult } from '../../contract/spin'
import { useLandedSpin } from '../spin/useLandedSpin'
import styles from './JackpotCelebration.module.css'

export function JackpotCelebration() {
  const spin = useLandedSpin()
  const [dismissed, setDismissed] = useState<SpinResult>()

  if (!spin?.jackpotWon || spin === dismissed) return null

  return <Celebration win={spin.win} onDismiss={() => setDismissed(spin)} />
}

function Celebration({ win, onDismiss }: { win: number; onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    dialog.current?.showModal()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismiss()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onDismiss])

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      className={reducedMotion ? `${styles.overlay} ${styles.still}` : styles.overlay}
    >
      <button type="button" className={styles.dismiss} onClick={onDismiss}>
        <span id={titleId} className={styles.title}>
          Jackpot!
        </span>
        <span className={styles.amount}>{formatJackpot(win)}</span>
        <span className={styles.credits}>credits</span>
        <span className={styles.hint}>Tap to collect</span>
      </button>
    </dialog>
  )
}
