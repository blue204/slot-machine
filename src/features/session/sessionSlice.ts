import { createSlice } from '@reduxjs/toolkit'
import { type LandedSpin, reelsLanded } from '../spin/spinSlice'

const LAST_SPINS = 5

export const sessionSlice = createSlice({
  name: 'session',
  initialState: {
    spins: 0,
    totalBet: 0,
    totalWon: 0,
    biggestWin: 0,
    lastSpins: [] as (LandedSpin & { number: number })[],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(reelsLanded, (state, { payload: spin }) => {
      state.spins += 1
      state.totalBet += spin.bet
      state.totalWon += spin.win
      state.biggestWin = Math.max(state.biggestWin, spin.win)
      state.lastSpins = [{ ...spin, number: state.spins }, ...state.lastSpins].slice(0, LAST_SPINS)
    })
  },
  selectors: {
    selectSession: (state) => state,
  },
})

export const { selectSession } = sessionSlice.selectors
