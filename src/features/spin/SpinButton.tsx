import { useEffect, useEffectEvent } from 'react'
import { useGetBalanceQuery, useLastSpin } from '../../app/api'
import { isTextEntryOrButton } from '../../app/keyboard'
import { useAppSelector } from '../../app/store'
import { selectAutoplaying } from '../autoplay/autoplaySlice'
import { selectBet } from '../bet/betSlice'
import { selectLanded } from './spinSlice'
import styles from './SpinButton.module.css'

export function SpinButton() {
  const [spin] = useLastSpin()
  const landed = useAppSelector(selectLanded)
  const bet = useAppSelector(selectBet)
  const autoplaying = useAppSelector(selectAutoplaying)
  const { data } = useGetBalanceQuery(undefined)
  const disabled = autoplaying || !landed || !data || data.balance < bet

  const spinIfReady = () => {
    if (!disabled) void spin({ bet })
  }
  const onSpinKey = useEffectEvent(spinIfReady)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ' ' || event.repeat || isTextEntryOrButton(event.target)) return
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
