import { useState } from 'react'
import { useGetMachineQuery } from '../../app/api'
import { Dialog } from '../dialog/Dialog'
import buttonStyles from '../dialog/TopBarButton.module.css'
import { combinationName } from '../symbols/combinationName'
import styles from './Info.module.css'

export function InfoButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className={buttonStyles.button} onClick={() => setOpen(true)}>
        <span className={buttonStyles.icon} aria-hidden>
          ⓘ
        </span>
        Info
      </button>
      {open && (
        <Dialog title="How to play" onClose={() => setOpen(false)}>
          <Info />
        </Dialog>
      )}
    </>
  )
}

function Info() {
  const { data: machine } = useGetMachineQuery(undefined)

  return (
    <div className={styles.info}>
      <p>
        Choose a bet and press SPIN. Only the middle row, the payline, counts: when its symbols
        match a combination you win the bet times its multiplier.
      </p>
      <p>
        Every bet adds 1% to the progressive jackpot. 3 × Lucky 7 at max bet pays the whole jackpot
        instead of the normal win.
      </p>
      {machine && (
        <table className={styles.paytable}>
          <caption className={styles.caption}>Paytable — times the bet</caption>
          <tbody>
            {machine.paytable.map((combination) => (
              <tr key={combination.id}>
                <th scope="row">{combinationName(combination)}</th>
                <td>× {combination.multiplier}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <p>RTP (return to player): about 95% of all bets are paid back over the long run.</p>
      <p className={styles.note}>
        Play-money credits only. The backend is simulated in your browser: every spin is decided by
        a mock server running on this page.
      </p>
    </div>
  )
}
