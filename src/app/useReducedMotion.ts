import { selectReduceMotion } from '../features/settings/settingsSlice'
import { useAppSelector } from './store'
import { useMediaQuery } from './useMediaQuery'

export const useReducedMotion = () => {
  const systemReducesMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  return useAppSelector(selectReduceMotion) || systemReducesMotion
}
