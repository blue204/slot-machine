import { type ReactNode, createContext, use, useEffect } from 'react'
import { useAppSelector } from '../../app/store'
import type { Sound } from './sound'
import { selectSoundOn } from './soundSlice'

const silence: Sound = {
  unlock: () => {},
  startTicking: () => {},
  stopTicking: () => {},
  play: () => {},
}

const SoundContext = createContext<Sound>(silence)

const FIRST_INTERACTIONS = ['pointerdown', 'keydown'] as const

export function SoundProvider({ sound, children }: { sound: Sound; children: ReactNode }) {
  const on = useAppSelector(selectSoundOn)

  useEffect(() => {
    const unlock = () => {
      sound.unlock()
      for (const type of FIRST_INTERACTIONS) window.removeEventListener(type, unlock, true)
    }
    for (const type of FIRST_INTERACTIONS) window.addEventListener(type, unlock, true)
    return () => {
      for (const type of FIRST_INTERACTIONS) window.removeEventListener(type, unlock, true)
    }
  }, [sound])

  useEffect(() => {
    if (!on) sound.stopTicking()
  }, [on, sound])

  return <SoundContext value={on ? sound : silence}>{children}</SoundContext>
}

export const useSound = () => use(SoundContext)
