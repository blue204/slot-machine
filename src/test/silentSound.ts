import type { Sound } from '../features/sound/sound'

export type SilentSound = Sound & { unlocked: boolean; heard: string[] }

export function createSilentSound(): SilentSound {
  const sound: SilentSound = {
    unlocked: false,
    heard: [],
    unlock: () => {
      sound.unlocked = true
    },
    startTicking: () => {
      sound.heard.push('ticking')
    },
    stopTicking: () => {
      if (sound.heard.at(-1) !== 'silence') sound.heard.push('silence')
    },
    play: (effect) => {
      sound.heard.push(effect)
    },
  }
  return sound
}
