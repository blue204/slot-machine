import { combineSlices, configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { autoplaySlice } from '../features/autoplay/autoplaySlice'
import { betSlice } from '../features/bet/betSlice'
import { sessionSlice } from '../features/session/sessionSlice'
import { saveSoundOn } from '../features/sound/soundPreference'
import { selectSoundOn, soundSlice } from '../features/sound/soundSlice'
import { spinSlice } from '../features/spin/spinSlice'
import { api } from './api'

const rootReducer = combineSlices(api, autoplaySlice, betSlice, spinSlice, sessionSlice, soundSlice)

export const makeStore = () => {
  const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefault) => getDefault().concat(api.middleware),
  })
  let soundOn = selectSoundOn(store.getState())
  store.subscribe(() => {
    const next = selectSoundOn(store.getState())
    if (next !== soundOn) saveSoundOn((soundOn = next))
  })
  return store
}

type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
export type RootState = ReturnType<typeof rootReducer>

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
