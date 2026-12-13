import { useGetMachineQuery, useLastSpin } from '../../app/api'
import { SYMBOL_NAMES, type SymbolId } from '../../contract/symbols'
import { SlotSymbol } from '../symbols/SlotSymbol'
import styles from './Machine.module.css'
import { WinDisplay } from './WinDisplay'

const REEL_NAMES = ['left', 'middle', 'right'] as const
const ROWS = ['top', 'payline', 'bottom'] as const
const LIGHTS = 18

const at = (strip: SymbolId[], stop: number) => strip[(stop + strip.length) % strip.length]!

const visibleSymbols = (strip: SymbolId[], stop: number) =>
  [at(strip, stop - 1), at(strip, stop), at(strip, stop + 1)] as const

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
  const { data: machine } = useGetMachineQuery(undefined)
  const [, lastSpin] = useLastSpin()
  if (!machine) return null

  const won = !lastSpin.isLoading && (lastSpin.data?.win ?? 0) > 0

  const reels = machine.reelStrips.map((strip, reel) =>
    visibleSymbols(strip, machine.restingStops[reel]!),
  )

  return (
    <section className={styles.machine} aria-label="Slot machine">
      <Marquee />
      <div className={styles.window}>
        <span className={`${styles.arrow} ${styles.arrowLeft}`} aria-hidden />
        <div className={won ? `${styles.reels} ${styles.won}` : styles.reels} aria-hidden>
          {reels.map((symbols, reel) => (
            <div key={REEL_NAMES[reel]} className={styles.reel}>
              {symbols.map((id, row) => (
                <div
                  key={ROWS[row]}
                  className={
                    ROWS[row] === 'payline' ? `${styles.cell} ${styles.payline}` : styles.cell
                  }
                >
                  <SlotSymbol id={id} className={styles.symbol} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <span className={`${styles.arrow} ${styles.arrowRight}`} aria-hidden />
      </div>
      <output aria-label="Payline" className={styles.visuallyHidden}>
        {reels.map(([, middle]) => SYMBOL_NAMES[middle]).join(', ')}
      </output>
      <WinDisplay paytable={machine.paytable} />
      <Marquee />
    </section>
  )
}
