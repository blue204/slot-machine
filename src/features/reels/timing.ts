export type SpinTiming = {
  minimumMs: number
  loopMs: number
  landingMs: number
  staggerMs: number
}

export const NORMAL: SpinTiming = { minimumMs: 2400, loopMs: 420, landingMs: 650, staggerMs: 300 }

export const TURBO: SpinTiming = { minimumMs: 800, loopMs: 260, landingMs: 320, staggerMs: 120 }

export const firstLandingStartsAt = ({ minimumMs, landingMs, staggerMs }: SpinTiming) =>
  minimumMs - landingMs - 2 * staggerMs
