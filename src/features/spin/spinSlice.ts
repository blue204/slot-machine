import { type PayloadAction, createSlice } from '@reduxjs/toolkit'
import { api } from '../../app/api'
import type { AppDispatch, RootState } from '../../app/store'
import type { SpinResult } from '../../contract/spin'
import type { SymbolId } from '../../contract/symbols'
import { loadPreferences } from '../settings/preferences'

export type LandedSpin = { bet: number; win: number; payline: [SymbolId, SymbolId, SymbolId] }

export const spinSlice = createSlice({
  name: 'spin',
  initialState: () => ({ landed: true, turbo: loadPreferences().turboByDefault, stakedBet: 0 }),
  reducers: {
    reelsLanded(state, _action: PayloadAction<LandedSpin>) {
      state.landed = true
    },
    turboToggled(state) {
      state.turbo = !state.turbo
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(api.endpoints.spin.matchPending, (state, action) => {
        state.landed = false
        state.stakedBet = action.meta.arg.originalArgs.bet
      })
      .addMatcher(api.endpoints.spin.matchRejected, (state) => {
        state.landed = true
      })
  },
  selectors: {
    selectLanded: (state) => state.landed,
    selectTurbo: (state) => state.turbo,
    selectSpinBet: (state) => state.stakedBet,
  },
})

export const { reelsLanded, turboToggled } = spinSlice.actions
export const { selectLanded, selectTurbo, selectSpinBet } = spinSlice.selectors

export const spinLanded =
  (result: SpinResult, payline: LandedSpin['payline']) =>
  (dispatch: AppDispatch, getState: () => RootState) => {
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
    dispatch(reelsLanded({ bet: selectSpinBet(getState()), win: result.win, payline }))
  }
