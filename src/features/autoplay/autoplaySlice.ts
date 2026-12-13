import { createSlice } from '@reduxjs/toolkit'
import { api } from '../../app/api'
import { spinSlice } from '../spin/spinSlice'

export const autoplaySlice = createSlice({
  name: 'autoplay',
  initialState: { length: 25, remaining: 0 },
  reducers: {
    autoplayStarted(state) {
      state.remaining = state.length
    },
    autoplayStopped(state) {
      state.remaining = 0
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(spinSlice.actions.reelsLanded, (state) => {
        state.remaining = Math.max(0, state.remaining - 1)
      })
      .addMatcher(api.endpoints.spin.matchFulfilled, (state, { payload }) => {
        if (payload.jackpotWon) state.remaining = 0
      })
      .addMatcher(api.endpoints.spin.matchRejected, (state) => {
        state.remaining = 0
      })
  },
  selectors: {
    selectAutoplayRemaining: (state) => state.remaining,
    selectAutoplaying: (state) => state.remaining > 0,
  },
})

export const { autoplayStarted, autoplayStopped } = autoplaySlice.actions
export const { selectAutoplayRemaining, selectAutoplaying } = autoplaySlice.selectors
