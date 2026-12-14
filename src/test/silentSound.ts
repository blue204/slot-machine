import type { Sound } from '../features/sound/sound'

export type SilentSound = Sound & { unlocked: boolean; ticking: boolean; heard: string[] }

export function createSilentSound(): SilentSound {
  const sound: SilentSound = {
    unlocked: false,
    ticking: false,
    heard: [],
    unlock: () => {
      sound.unlocked = true
    },
    startTicking: () => {
      if (!sound.ticking) sound.heard.push('ticking')
      sound.ticking = true
    },
    stopTicking: () => {
      if (sound.ticking) sound.heard.push('silence')
      sound.ticking = false
    },
    play: (effect) => {
      sound.heard.push(effect)
    },
  }
  return sound
}
