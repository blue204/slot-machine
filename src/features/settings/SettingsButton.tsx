import { useState } from 'react'
import { useResetMutation } from '../../app/api'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { selectAutoplaying } from '../autoplay/autoplaySlice'
import { Dialog } from '../dialog/Dialog'
import buttonStyles from '../dialog/TopBarButton.module.css'
import { selectLanded } from '../spin/spinSlice'
import styles from './Settings.module.css'
import { AUTOPLAY_LENGTHS } from './preferences'
import {
  autoplayLengthChosen,
  reduceMotionToggled,
  selectAutoplayLength,
  selectReduceMotion,
  selectTurboByDefault,
  turboByDefaultToggled,
} from './settingsSlice'

export function SettingsButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className={buttonStyles.button} onClick={() => setOpen(true)}>
        <span className={buttonStyles.icon} aria-hidden>
          ⚙
        </span>
        Settings
      </button>
      {open && (
        <Dialog title="Settings" onClose={() => setOpen(false)}>
          <Settings />
        </Dialog>
      )}
    </>
  )
}

function Settings() {
  const dispatch = useAppDispatch()
  const autoplayLength = useAppSelector(selectAutoplayLength)
  const turboByDefault = useAppSelector(selectTurboByDefault)
  const reduceMotion = useAppSelector(selectReduceMotion)
  const [reset, { isLoading: resetting }] = useResetMutation()
  const landed = useAppSelector(selectLanded)
  const autoplaying = useAppSelector(selectAutoplaying)

  return (
    <div className={styles.settings}>
      <fieldset role="radiogroup" className={styles.lengths}>
        <legend className={styles.legend}>Autoplay length</legend>
        {AUTOPLAY_LENGTHS.map((length) => (
          <label key={length} className={styles.length}>
            <input
              type="radio"
              name="autoplay-length"
              value={length}
              checked={length === autoplayLength}
              onChange={() => dispatch(autoplayLengthChosen(length))}
            />
            {length}
          </label>
        ))}
      </fieldset>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={turboByDefault}
          onChange={() => dispatch(turboByDefaultToggled())}
        />
        Turbo by default
      </label>
      <label className={styles.toggle}>
        <input
          type="checkbox"
          checked={reduceMotion}
          onChange={() => dispatch(reduceMotionToggled())}
        />
        Reduce motion
      </label>
      <button
        type="button"
        className={styles.reset}
        disabled={resetting || !landed || autoplaying}
        onClick={() => void reset(undefined)}
      >
        Reset balance and jackpot
      </button>
    </div>
  )
}
