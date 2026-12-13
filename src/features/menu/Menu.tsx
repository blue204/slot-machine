import { useId, useRef } from 'react'
import { ReturnFocusTo } from '../dialog/Dialog'
import { InfoButton } from '../info/InfoButton'
import { SettingsButton } from '../settings/SettingsButton'
import { SoundSwitch } from '../sound/SoundSwitch'
import styles from './Menu.module.css'

export function Menu() {
  const id = useId()
  const button = useRef<HTMLButtonElement>(null)

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.button}
        popoverTarget={id}
        aria-label="Menu"
      >
        <span aria-hidden>☰</span>
      </button>
      <div id={id} popover="auto" className={styles.menu}>
        <ReturnFocusTo value={button}>
          <SoundSwitch />
          <InfoButton />
          <SettingsButton />
        </ReturnFocusTo>
      </div>
    </>
  )
}
