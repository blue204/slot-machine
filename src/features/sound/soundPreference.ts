const KEY = 'lucky-reels:sound'

export const loadSoundOn = () => localStorage.getItem(KEY) !== 'off'

export const saveSoundOn = (on: boolean) => localStorage.setItem(KEY, on ? 'on' : 'off')
