import { combineSlices, configureStore } from '@reduxjs/toolkit'
import { useDispatch, useSelector } from 'react-redux'
import { betSlice } from '../features/bet/betSlice'
import { sessionSlice } from '../features/session/sessionSlice'
import { spinSlice } from '../features/spin/spinSlice'
import { api } from './api'

const rootReducer = combineSlices(api, betSlice, spinSlice, sessionSlice)

export const makeStore = () =>
  configureStore({
    reducer: rootReducer,
    middleware: (getDefault) => getDefault().concat(api.middleware),
  })

type AppStore = ReturnType<typeof makeStore>
export type AppDispatch = AppStore['dispatch']
export type RootState = ReturnType<typeof rootReducer>

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
