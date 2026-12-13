import { type ReactNode, useId } from 'react'
import { formatCredits } from '../../app/format'
import { useAppSelector } from '../../app/store'
import { SYMBOL_NAMES } from '../../contract/symbols'
import type { LandedSpin } from '../spin/spinSlice'
import { SlotSymbol } from '../symbols/SlotSymbol'
import { selectSession } from './sessionSlice'
import { Net } from './Net'
import styles from './SessionPanel.module.css'

function Stat({ label, children }: { label: string; children: ReactNode }) {
  const id = useId()
  return (
    <div className={styles.stat}>
      <dt id={id} className={styles.label}>
        {label}
      </dt>
      <dd aria-labelledby={id} className={styles.value}>
        {children}
      </dd>
    </div>
  )
}

const REELS = [0, 1, 2] as const

function LastSpin({ bet, win, payline }: LandedSpin) {
  return (
    <li className={styles.lastSpin}>
      <span className={styles.symbols} aria-hidden>
        {REELS.map((reel) => (
          <SlotSymbol key={reel} id={payline[reel]} className={styles.symbol} />
        ))}
      </span>
      <span className={styles.visuallyHidden}>
        {payline.map((symbol) => SYMBOL_NAMES[symbol]).join(', ')}
      </span>
      <Net net={win - bet} />
    </li>
  )
}

export function SessionPanel() {
  const session = useAppSelector(selectSession)
  const headingId = useId()
  const lastSpinsId = useId()

  return (
    <section className={styles.panel} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        Session
      </h2>
      <dl className={styles.stats}>
        <Stat label="Spins">{session.spins}</Stat>
        <Stat label="Total bet">{formatCredits(session.totalBet)}</Stat>
        <Stat label="Total won">{formatCredits(session.totalWon)}</Stat>
        <Stat label="Biggest win">{formatCredits(session.biggestWin)}</Stat>
        <Stat label="Net">
          <Net net={session.totalWon - session.totalBet} />
        </Stat>
      </dl>
      <h3 id={lastSpinsId} className={styles.subheading}>
        Last spins
      </h3>
      {session.lastSpins.length > 0 ? (
        <ol aria-labelledby={lastSpinsId} className={styles.lastSpins}>
          {session.lastSpins.map((spin) => (
            <LastSpin key={spin.number} {...spin} />
          ))}
        </ol>
      ) : (
        <p className={styles.empty}>No spins yet</p>
      )}
    </section>
  )
}
