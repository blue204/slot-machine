import { useEffect, useEffectEvent, useRef } from 'react'
import type { Stops } from '../../contract/machine'
import type { SymbolId } from '../../contract/symbols'
import { SlotSymbol } from '../symbols/SlotSymbol'
import styles from './Reels.module.css'
import { NORMAL, type SpinTiming, TURBO, firstLandingStartsAt } from './timing'

const COPIES = 4
const REEL_NAMES = ['left', 'middle', 'right'] as const
const OVERSHOOT_CELLS = 0.3

type Props = {
  strips: SymbolId[][]
  restingStops: Stops
  spinning: boolean
  target: Stops | undefined
  won: boolean
  turbo: boolean
  reducedMotion: boolean
  onStarted: () => void
  onReelStopped: () => void
  onLanded: () => void
}

const topRowIndex = (stripLength: number, stop: number) => stripLength + stop - 1

const cellsOf = (strip: SymbolId[]) =>
  Array.from({ length: COPIES * strip.length }, (_, position) => ({
    position,
    id: strip[position % strip.length]!,
  }))

const cancelAll = (animations: { current: Animation[] }) => {
  for (const animation of animations.current) animation.cancel()
  animations.current = []
}

const translate = (stripLength: number, cellIndex: number) =>
  `translateY(${-(cellIndex / (COPIES * stripLength)) * 100}%)`

export function Reels({
  strips,
  restingStops,
  spinning,
  target,
  won,
  turbo,
  reducedMotion,
  onStarted,
  onReelStopped,
  onLanded,
}: Props) {
  const stripElements = useRef<(HTMLDivElement | null)[]>([])
  const animations = useRef<Animation[]>([])
  const startedAt = useRef(0)
  const timing: SpinTiming = turbo ? TURBO : NORMAL

  const startLooping = useEffectEvent(() => {
    cancelAll(animations)
    startedAt.current = performance.now()
    strips.forEach((strip, reel) => {
      const element = stripElements.current[reel]
      if (!element) return
      const top = topRowIndex(strip.length, restingStops[reel]!)
      animations.current.push(
        element.animate(
          [
            { transform: translate(strip.length, top + strip.length) },
            { transform: translate(strip.length, top) },
          ],
          { duration: timing.loopMs, iterations: Infinity },
        ),
      )
    })
  })

  const land = useEffectEvent((stops: Stops) => {
    if (reducedMotion) {
      strips.forEach(() => onReelStopped())
      onLanded()
      return []
    }
    const elapsed = performance.now() - startedAt.current
    const wait = Math.max(0, firstLandingStartsAt(timing) - elapsed)
    return strips.map((strip, reel) =>
      window.setTimeout(
        () => {
          const element = stripElements.current[reel]
          if (!element) return
          const top = topRowIndex(strip.length, stops[reel]!)
          animations.current[reel]?.cancel()
          const landing = element.animate(
            [
              {
                transform: translate(strip.length, top + strip.length),
                easing: 'cubic-bezier(0.25, 0.75, 0.4, 1)',
              },
              {
                transform: translate(strip.length, top - OVERSHOOT_CELLS),
                offset: 0.85,
                easing: 'ease-in-out',
              },
              { transform: translate(strip.length, top) },
            ],
            { duration: timing.landingMs, fill: 'forwards' },
          )
          animations.current[reel] = landing
          landing.onfinish = () => {
            onReelStopped()
            if (reel === strips.length - 1) onLanded()
          }
        },
        wait + reel * timing.staggerMs,
      ),
    )
  })

  const start = useEffectEvent(() => {
    onStarted()
    if (!reducedMotion) startLooping()
  })

  useEffect(() => {
    if (spinning) start()
  }, [spinning])

  useEffect(() => {
    const timers = spinning && target ? land(target) : []
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [spinning, target])

  useEffect(() => {
    if (!spinning && !target) cancelAll(animations)
  }, [spinning, target])

  return (
    <div className={won ? `${styles.reels} ${styles.won}` : styles.reels} aria-hidden>
      {strips.map((strip, reel) => (
        <div key={REEL_NAMES[reel]} className={styles.reel}>
          <div className={styles.band} />
          <div
            key={reducedMotion ? restingStops.join() : undefined}
            ref={(element) => {
              stripElements.current[reel] = element
            }}
            className={reducedMotion ? `${styles.strip} ${styles.fade}` : styles.strip}
            style={{
              transform: translate(strip.length, topRowIndex(strip.length, restingStops[reel]!)),
            }}
          >
            {cellsOf(strip).map(({ position, id }) => (
              <div key={position} className={styles.cell}>
                <SlotSymbol id={id} className={styles.symbol} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
