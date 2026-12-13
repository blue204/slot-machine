import { useLastSpin } from '../../app/api'
import { useAppSelector } from '../../app/store'
import { selectLanded } from './spinSlice'

export function useLandedSpin() {
  const [, { data: spin }] = useLastSpin()
  const landed = useAppSelector(selectLanded)
  return landed ? spin : undefined
}
