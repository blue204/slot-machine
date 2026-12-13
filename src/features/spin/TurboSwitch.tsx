import { useAppDispatch, useAppSelector } from '../../app/store'
import styles from './TurboSwitch.module.css'
import { selectTurbo, turboToggled } from './spinSlice'

export function TurboSwitch() {
  const dispatch = useAppDispatch()
  const turbo = useAppSelector(selectTurbo)

  return (
    <button
      type="button"
      className={styles.turbo}
      aria-pressed={turbo}
      onClick={() => dispatch(turboToggled())}
    >
      <span className={styles.icon} aria-hidden>
        ⚡
      </span>
      Turbo
    </button>
  )
}
