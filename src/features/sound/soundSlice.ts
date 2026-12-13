import { createSlice } from '@reduxjs/toolkit'
import { loadSoundOn } from './soundPreference'

export const soundSlice = createSlice({
  name: 'sound',
  initialState: () => ({ on: loadSoundOn() }),
  reducers: {
    soundToggled(state) {
      state.on = !state.on
    },
  },
  selectors: {
    selectSoundOn: (state) => state.on,
  },
})

export const { soundToggled } = soundSlice.actions
export const { selectSoundOn } = soundSlice.selectors
