import { createSlice } from '@reduxjs/toolkit'
import { loadPreferences } from '../settings/preferences'

export const soundSlice = createSlice({
  name: 'sound',
  initialState: () => ({ on: loadPreferences().soundOn }),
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
