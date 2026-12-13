import { useEffect } from 'react'
import { useGetMachineQuery, useLastSpin } from '../../app/api'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { useReducedMotion } from '../../app/useReducedMotion'
import type { Stops } from '../../contract/machine'
import { SYMBOL_NAMES, type SymbolId } from '../../contract/symbols'
import { Reels } from '../reels/Reels'
import { useSound } from '../sound/SoundProvider'
import {
  type LandedSpin,
  selectLanded,
  selectSpinBet,
  selectTurbo,
  spinLanded,
} from '../spin/spinSlice'
import styles from './Machine.module.css'
import { WinDisplay } from './WinDisplay'

const LIGHTS = 18
const BIG_WIN_MULTIPLIER = 25

const at = (strip: SymbolId[], stop: number) => strip[stop % strip.length]!

const paylineAt = (strips: SymbolId[][], stops: Stops): LandedSpin['payline'] => [
  at(strips[0]!, stops[0]),
  at(strips[1]!, stops[1]),
  at(strips[2]!, stops[2]),
]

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
  const sound = useSound()

  useEffect(() => {
    if (landed) sound.stopTicking()
  }, [landed, sound])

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
          onStarted={() => sound.startTicking()}
          onReelStopped={() => sound.play('reel-stop')}
          onLanded={() => {
            sound.stopTicking()
            if (!result) return
            if (result.jackpotWon) sound.play('jackpot')
            else if (result.win > 0) sound.play('win')
            dispatch(spinLanded(result, paylineAt(machine.reelStrips, result.stops)))
          }}
        />
        <span className={`${styles.arrow} ${styles.arrowRight}`} aria-hidden />
      </div>
      <output aria-label="Payline" className={styles.visuallyHidden}>
        {paylineAt(machine.reelStrips, machine.restingStops)
          .map((symbol) => SYMBOL_NAMES[symbol])
          .join(', ')}
      </output>
      <WinDisplay paytable={machine.paytable} />
      <Marquee />
    </section>
  )
}
