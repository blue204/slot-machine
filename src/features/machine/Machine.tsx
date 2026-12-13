import { useGetMachineQuery, useLastSpin } from '../../app/api'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { useReducedMotion } from '../../app/useReducedMotion'
import { SYMBOL_NAMES, type SymbolId } from '../../contract/symbols'
import { Reels } from '../reels/Reels'
import { selectLanded, selectSpinBet, selectTurbo, spinLanded } from '../spin/spinSlice'
import styles from './Machine.module.css'
import { WinDisplay } from './WinDisplay'

const LIGHTS = 18
const BIG_WIN_MULTIPLIER = 25

const at = (strip: SymbolId[], stop: number) => strip[stop % strip.length]!

function Marquee() {
  return (
    <div className={styles.marquee} aria-hidden>
      {Array.from({ length: LIGHTS }, (_, i) => (
        <span key={i} className={styles.light} />
      ))}
    </div>
  )
}

export function Machine() {
  const dispatch = useAppDispatch()
  const { data: machine } = useGetMachineQuery(undefined)
  const [, lastSpin] = useLastSpin()
  const landed = useAppSelector(selectLanded)
  const turbo = useAppSelector(selectTurbo)
  const bet = useAppSelector(selectSpinBet)
  const reducedMotion = useReducedMotion()
  if (!machine) return null

  const result = lastSpin.data
  const win = landed ? (result?.win ?? 0) : 0
  const won = win > 0
  const chasing = won && win >= BIG_WIN_MULTIPLIER * bet && !reducedMotion

  return (
    <section
      className={styles.machine}
      aria-label="Slot machine"
      data-lights={chasing ? 'chasing' : 'still'}
    >
      <Marquee />
      <div className={styles.window}>
        <span className={`${styles.arrow} ${styles.arrowLeft}`} aria-hidden />
        <Reels
          strips={machine.reelStrips}
          restingStops={machine.restingStops}
          spinning={!landed}
          target={landed ? undefined : result?.stops}
          won={won}
          turbo={turbo}
          reducedMotion={reducedMotion}
          onLanded={() => {
            if (result) dispatch(spinLanded(result))
          }}
        />
        <span className={`${styles.arrow} ${styles.arrowRight}`} aria-hidden />
      </div>
      <output aria-label="Payline" className={styles.visuallyHidden}>
        {machine.reelStrips
          .map((strip, reel) => SYMBOL_NAMES[at(strip, machine.restingStops[reel]!)])
          .join(', ')}
      </output>
      <WinDisplay paytable={machine.paytable} />
      <Marquee />
    </section>
  )
}
