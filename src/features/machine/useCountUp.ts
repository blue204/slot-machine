import { useEffect, useState } from 'react'

const COUNT_UP_MS = 1200

const easeOut = (progress: number) => 1 - (1 - progress) ** 3

export function useCountUp(target: number, animate: boolean, countKey: string | undefined) {
  const [counted, setCounted] = useState({ countKey, value: 0 })

  useEffect(() => {
    let frame = 0
    const startedAt = performance.now()
    const tick = (now: number) => {
      const progress = Math.min(1, Math.max(0, now - startedAt) / COUNT_UP_MS)
      setCounted({
        countKey,
        value: progress < 1 ? Math.floor(target * easeOut(progress)) : target,
      })
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    if (animate) frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, animate, countKey])

  if (!animate) return target
  return counted.countKey === countKey ? counted.value : 0
}
