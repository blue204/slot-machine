import { useEffect, useState } from 'react'

const TICK_MS = 1000

export function useTimePlayed() {
  const [playedMs, setPlayedMs] = useState(0)

  useEffect(() => {
    let banked = 0
    let visibleSince: number | undefined
    let ticker: number | undefined

    const update = () => {
      setPlayedMs(banked + (visibleSince === undefined ? 0 : Date.now() - visibleSince))
    }

    const resume = () => {
      visibleSince = Date.now()
      ticker = window.setInterval(update, TICK_MS)
    }

    const pause = () => {
      window.clearInterval(ticker)
      if (visibleSince !== undefined) banked += Date.now() - visibleSince
      visibleSince = undefined
      update()
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') pause()
      else if (visibleSince === undefined) resume()
    }

    if (document.visibilityState !== 'hidden') resume()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      window.clearInterval(ticker)
    }
  }, [])

  return playedMs
}
