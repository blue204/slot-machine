import { useAppDispatch, useAppSelector } from '../../app/store'
import styles from './SoundSwitch.module.css'
import { selectSoundOn, soundToggled } from './soundSlice'

export function SoundSwitch() {
  const dispatch = useAppDispatch()
  const on = useAppSelector(selectSoundOn)

  return (
    <button
      type="button"
      className={styles.sound}
      aria-pressed={on}
      onClick={() => dispatch(soundToggled())}
    >
      <span className={styles.icon} aria-hidden>
        {on ? '🔊' : '🔇'}
      </span>
      <span className={styles.label}>Sound</span>
    </button>
  )
}
