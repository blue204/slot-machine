import { z } from 'zod'

const KEY = 'lucky-reels:preferences'

export const AUTOPLAY_LENGTHS = [10, 25, 50, 100] as const

export type AutoplayLength = (typeof AUTOPLAY_LENGTHS)[number]

const DEFAULTS = {
  soundOn: true,
  autoplayLength: 25 as AutoplayLength,
  turboByDefault: false,
  reduceMotion: false,
}

const PreferencesSchema = z.object({
  soundOn: z.boolean().catch(DEFAULTS.soundOn),
  autoplayLength: z.union(AUTOPLAY_LENGTHS.map((n) => z.literal(n))).catch(DEFAULTS.autoplayLength),
  turboByDefault: z.boolean().catch(DEFAULTS.turboByDefault),
  reduceMotion: z.boolean().catch(DEFAULTS.reduceMotion),
})

export type Preferences = z.infer<typeof PreferencesSchema>

function readStored(): unknown {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}')
  } catch {
    return {}
  }
}

export const loadPreferences = (): Preferences =>
  PreferencesSchema.catch(DEFAULTS).parse(readStored())

export const savePreferences = (preferences: Preferences) =>
  localStorage.setItem(KEY, JSON.stringify(preferences))
