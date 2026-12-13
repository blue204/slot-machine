import { type PayloadAction, createSlice } from '@reduxjs/toolkit'

export const TABS = ['paytable', 'session', 'lastSpins'] as const
export type Tab = (typeof TABS)[number]

export const tabsSlice = createSlice({
  name: 'tabs',
  initialState: { open: null as Tab | null },
  reducers: {
    tabToggled(state, { payload: tab }: PayloadAction<Tab>) {
      state.open = state.open === tab ? null : tab
    },
  },
  selectors: {
    selectOpenTab: (state) => state.open,
  },
})

export const { tabToggled } = tabsSlice.actions
export const { selectOpenTab } = tabsSlice.selectors
