import { useSyncExternalStore } from 'react'
import { selectReduceMotion } from '../features/settings/settingsSlice'
import { useAppSelector } from './store'

const QUERY = '(prefers-reduced-motion: reduce)'

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export const useReducedMotion = () => {
  const systemReducesMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
  )
  return useAppSelector(selectReduceMotion) || systemReducesMotion
}
