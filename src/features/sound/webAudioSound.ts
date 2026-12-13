import type { Sound, SoundEffect } from './sound'

const TICK_INTERVAL_MS = 90
const MASTER_VOLUME = 0.25

type Note = { frequency: number; at: number; duration: number; type?: OscillatorType }

const JINGLE: Note[] = [523.25, 659.25, 783.99, 1046.5].map((frequency, i) => ({
  frequency,
  at: i * 0.09,
  duration: 0.16,
  type: 'triangle',
}))

const FANFARE: Note[] = [
  ...[392, 523.25, 659.25, 783.99].map((frequency, i) => ({
    frequency,
    at: i * 0.12,
    duration: 0.14,
    type: 'square' as const,
  })),
  { frequency: 1046.5, at: 0.5, duration: 0.7, type: 'square' },
  { frequency: 783.99, at: 0.5, duration: 0.7, type: 'triangle' },
  { frequency: 659.25, at: 0.5, duration: 0.7, type: 'triangle' },
]

const REEL_STOP: Note[] = [{ frequency: 140, at: 0, duration: 0.12, type: 'sine' }]

const TICK: Note[] = [{ frequency: 1800, at: 0, duration: 0.025, type: 'square' }]

const MELODIES: Record<SoundEffect, Note[]> = {
  'reel-stop': REEL_STOP,
  win: JINGLE,
  jackpot: FANFARE,
}

export function createWebAudioSound(): Sound {
  let context: AudioContext | undefined
  let master: GainNode | undefined
  let ticker: number | undefined

  const playNotes = (notes: Note[], volume = 1) => {
    if (!context || !master || context.state !== 'running') return
    const now = context.currentTime
    for (const { frequency, at, duration, type = 'sine' } of notes) {
      const oscillator = new OscillatorNode(context, { type, frequency })
      const envelope = new GainNode(context, { gain: 0 })
      envelope.gain.setValueAtTime(0, now + at)
      envelope.gain.linearRampToValueAtTime(volume, now + at + 0.005)
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + at + duration)
      oscillator.connect(envelope).connect(master)
      oscillator.start(now + at)
      oscillator.stop(now + at + duration + 0.02)
    }
  }

  const stopTicking = () => {
    window.clearInterval(ticker)
    ticker = undefined
  }

  return {
    unlock() {
      if (!context) {
        context = new AudioContext()
        master = new GainNode(context, { gain: MASTER_VOLUME })
        master.connect(context.destination)
      }
      void context.resume()
    },
    startTicking() {
      if (ticker !== undefined) return
      ticker = window.setInterval(() => playNotes(TICK, 0.3), TICK_INTERVAL_MS)
    },
    stopTicking,
    play(effect) {
      playNotes(MELODIES[effect])
    },
  }
}
