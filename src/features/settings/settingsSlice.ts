import { type PayloadAction, createSlice } from '@reduxjs/toolkit'
import { type AutoplayLength, loadPreferences } from './preferences'

export const settingsSlice = createSlice({
  name: 'settings',
  initialState: () => {
    const { autoplayLength, turboByDefault, reduceMotion } = loadPreferences()
    return { autoplayLength, turboByDefault, reduceMotion }
  },
  reducers: {
    autoplayLengthChosen(state, action: PayloadAction<AutoplayLength>) {
      state.autoplayLength = action.payload
    },
    reduceMotionToggled(state) {
      state.reduceMotion = !state.reduceMotion
    },
    turboByDefaultToggled(state) {
      state.turboByDefault = !state.turboByDefault
    },
  },
  selectors: {
    selectAutoplayLength: (state) => state.autoplayLength,
    selectTurboByDefault: (state) => state.turboByDefault,
    selectReduceMotion: (state) => state.reduceMotion,
  },
})

export const { autoplayLengthChosen, reduceMotionToggled, turboByDefaultToggled } =
  settingsSlice.actions
export const { selectAutoplayLength, selectReduceMotion, selectTurboByDefault } =
  settingsSlice.selectors
