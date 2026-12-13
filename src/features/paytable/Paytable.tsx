import { useGetMachineQuery } from '../../app/api'
import { formatCredits } from '../../app/format'
import { useAppSelector } from '../../app/store'
import type { Combination } from '../../contract/machine'
import { selectBet } from '../bet/betSlice'
import { useLandedSpin } from '../spin/useLandedSpin'
import { SlotSymbol } from '../symbols/SlotSymbol'
import { combinationName } from '../symbols/combinationName'
import styles from './Paytable.module.css'

function CombinationSymbols({ kind, symbol }: Combination) {
  return (
    <span className={styles.symbols} aria-hidden>
      <SlotSymbol id={symbol} className={styles.symbol} />
      <SlotSymbol id={symbol} className={styles.symbol} />
      {kind === 'three' ? (
        <SlotSymbol id={symbol} className={styles.symbol} />
      ) : (
        <span className={styles.any} />
      )}
    </span>
  )
}

export function Paytable() {
  const { data: machine } = useGetMachineQuery(undefined)
  const bet = useAppSelector(selectBet)
  const wonCombinationId = useLandedSpin()?.combination
  if (!machine) return null

  return (
    <div className={styles.panel}>
      <table className={styles.paytable}>
        <caption className={styles.caption}>
          Paytable <span className={styles.scope}>— middle line, bet {formatCredits(bet)}</span>
        </caption>
        <thead className={styles.visuallyHidden}>
          <tr>
            <th scope="col">Combination</th>
            <th scope="col">Win</th>
          </tr>
        </thead>
        <tbody>
          {machine.paytable.map((combination) => (
            <tr
              key={combination.id}
              className={styles.row}
              aria-current={combination.id === wonCombinationId ? 'true' : undefined}
            >
              <th scope="row" className={styles.combination}>
                <CombinationSymbols {...combination} />
                <span className={styles.name}>{combinationName(combination)}</span>
              </th>
              <td className={styles.amount}>{formatCredits(combination.multiplier * bet)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
