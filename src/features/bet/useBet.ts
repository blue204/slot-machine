import { useGetMachineQuery } from '../../app/api'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { selectAutoplaying } from '../autoplay/autoplaySlice'
import { selectLanded } from '../spin/spinSlice'
import { betChosen, selectBet } from './betSlice'

export function useBet() {
  const dispatch = useAppDispatch()
  const bet = useAppSelector(selectBet)
  const ladder = useGetMachineQuery(undefined).data?.betLadder ?? []
  const spinning = !useAppSelector(selectLanded)
  const autoplaying = useAppSelector(selectAutoplaying)
  const step = ladder.indexOf(bet)
  const locked = spinning || autoplaying || step === -1

  const choose = (index: number) => {
    const next = ladder[index]
    if (!locked && next !== undefined) dispatch(betChosen(next))
  }

  return {
    bet,
    canDecrease: !locked && step > 0,
    canIncrease: !locked && step < ladder.length - 1,
    decrease: () => choose(step - 1),
    increase: () => choose(step + 1),
    max: () => choose(ladder.length - 1),
  }
}
