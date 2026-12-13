import { type PayloadAction, createSlice } from '@reduxjs/toolkit'

export const DEFAULT_BET = 5

export const betSlice = createSlice({
  name: 'bet',
  initialState: { bet: DEFAULT_BET },
  reducers: {
    betChosen(state, action: PayloadAction<number>) {
      state.bet = action.payload
    },
  },
  selectors: {
    selectBet: (state) => state.bet,
  },
})

export const { betChosen } = betSlice.actions
export const { selectBet } = betSlice.selectors
