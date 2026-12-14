import { useGetBalanceQuery, useGetMachineQuery, useTopUpMutation } from '../../app/api'
import { useAppSelector } from '../../app/store'
import { selectLanded } from '../spin/spinSlice'
import styles from './TopUpButton.module.css'

export function TopUpButton() {
  const balance = useGetBalanceQuery(undefined).data?.balance
  const ladder = useGetMachineQuery(undefined).data?.betLadder
  const landed = useAppSelector(selectLanded)
  const [topUp, { isLoading }] = useTopUpMutation()

  if (!landed || balance === undefined || !ladder || balance >= Math.min(...ladder)) return null

  return (
    <button
      type="button"
      className={styles.topUp}
      disabled={isLoading}
      onClick={() => void topUp(undefined)}
    >
      Top up 1,000 credits
    </button>
  )
}
