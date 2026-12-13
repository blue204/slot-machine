import { createSlice } from '@reduxjs/toolkit'
import { api } from '../../app/api'
import type { AppDispatch } from '../../app/store'
import type { SpinResult } from '../../contract/spin'

export const spinSlice = createSlice({
  name: 'spin',
  initialState: { landed: true, turbo: false },
  reducers: {
    reelsLanded(state) {
      state.landed = true
    },
    turboToggled(state) {
      state.turbo = !state.turbo
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(api.endpoints.spin.matchPending, (state) => {
        state.landed = false
      })
      .addMatcher(api.endpoints.spin.matchRejected, (state) => {
        state.landed = true
      })
  },
  selectors: {
    selectLanded: (state) => state.landed,
    selectTurbo: (state) => state.turbo,
  },
})

export const { turboToggled } = spinSlice.actions
export const { selectLanded, selectTurbo } = spinSlice.selectors

export const spinLanded = (result: SpinResult) => (dispatch: AppDispatch) => {
  dispatch(
    api.util.updateQueryData('getBalance', undefined, (draft) => {
      draft.balance = result.balance
    }),
  )
  dispatch(
    api.util.updateQueryData('getMachine', undefined, (draft) => {
      draft.restingStops = result.stops
      draft.jackpot = result.jackpot
    }),
  )
  dispatch(spinSlice.actions.reelsLanded())
}
