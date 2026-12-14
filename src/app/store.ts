import { combineSlices, configureStore, createSelector } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { autoplaySlice } from '../features/autoplay/autoplaySlice'
import { betSlice } from '../features/bet/betSlice'
import { sessionSlice } from '../features/session/sessionSlice'
import { type Preferences, savePreferences } from '../features/settings/preferences'
import {
  selectAutoplayLength,
  selectReduceMotion,
  selectTurboByDefault,
  settingsSlice,
} from '../features/settings/settingsSlice'
import { selectSoundOn, soundSlice } from '../features/sound/soundSlice'
import { spinSlice } from '../features/spin/spinSlice'
import { tabsSlice } from '../features/tabs/tabsSlice'
import { api } from './api'

const rootReducer = combineSlices(
  api,
  autoplaySlice,
  betSlice,
  spinSlice,
  sessionSlice,
  soundSlice,
  settingsSlice,
  tabsSlice,
)

const selectPreferences = createSelector(
  [selectSoundOn, selectAutoplayLength, selectTurboByDefault, selectReduceMotion],
  (soundOn, autoplayLength, turboByDefault, reduceMotion): Preferences => ({
    soundOn,
    autoplayLength,
    turboByDefault,
    reduceMotion,
  }),
)

export const makeStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefault) => getDefault().concat(api.middleware),
  })
  let saved = selectPreferences(store.getState())
  store.subscribe(() => {
    const next = selectPreferences(store.getState())
    if (next !== saved) savePreferences((saved = next))
  })
  return store
}

type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
export type RootState = ReturnType<typeof rootReducer>

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
