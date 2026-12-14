import { useEffect } from 'react'
import { useGetBalanceQuery, useLastSpin } from '../../app/api'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { selectBet } from '../bet/betSlice'
import { selectAutoplayLength } from '../settings/settingsSlice'
import { selectLanded } from '../spin/spinSlice'
import styles from './AutoplayButton.module.css'
import {
  autoplayStarted,
  autoplayStopped,
  selectAutoplayRemaining,
  selectAutoplaying,
} from './autoplaySlice'
import { usePageVisible } from './usePageVisible'

const PAUSE_BETWEEN_SPINS_MS = 500

export function AutoplayButton() {
  const dispatch = useAppDispatch()
  const [spin] = useLastSpin()
  const remaining = useAppSelector(selectAutoplayRemaining)
  const autoplaying = useAppSelector(selectAutoplaying)
  const landed = useAppSelector(selectLanded)
  const bet = useAppSelector(selectBet)
  const length = useAppSelector(selectAutoplayLength)
  const { data } = useGetBalanceQuery(undefined)
  const visible = usePageVisible()
  const canCoverBet = !!data && data.balance >= bet

  useEffect(() => {
    if (autoplaying && landed && !canCoverBet) dispatch(autoplayStopped())
    const timer =
      autoplaying && landed && visible && canCoverBet
        ? window.setTimeout(() => void spin({ bet }), PAUSE_BETWEEN_SPINS_MS)
        : undefined
    return () => window.clearTimeout(timer)
  }, [autoplaying, landed, visible, canCoverBet, bet, spin, dispatch])

  const toggle = () => {
    if (autoplaying) {
      dispatch(autoplayStopped())
      return
    }
    dispatch(autoplayStarted(length))
    void spin({ bet })
  }

  return (
    <button
      type="button"
      className={styles.autoplay}
      aria-pressed={autoplaying}
      disabled={!autoplaying && (!landed || !canCoverBet)}
      onClick={toggle}
    >
      Autoplay
      {autoplaying && <span className={styles.remaining}>{remaining}</span>}
    </button>
  )
}
