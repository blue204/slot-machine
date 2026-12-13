import { useEffect, useEffectEvent } from 'react'
import { useGetBalanceQuery, useLastSpin } from '../../app/api'
import styles from './SpinButton.module.css'

const BET = 5

const isTypingOrPressing = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('button, input, select, textarea') !== null

export function SpinButton() {
  const [spin, { isLoading }] = useLastSpin()
  const { data } = useGetBalanceQuery(undefined)
  const disabled = isLoading || !data || data.balance < BET

  const spinIfReady = () => {
    if (!disabled) void spin({ bet: BET })
  }
  const onSpinKey = useEffectEvent(spinIfReady)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ' ' || event.repeat || isTypingOrPressing(event.target)) return
      event.preventDefault()
      onSpinKey()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <button type="button" className={styles.spin} disabled={disabled} onClick={spinIfReady}>
      Spin
    </button>
  )
}
