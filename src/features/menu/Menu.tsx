import { useId } from 'react'
import { InfoButton } from '../info/InfoButton'
import { SettingsButton } from '../settings/SettingsButton'
import { SoundSwitch } from '../sound/SoundSwitch'
import styles from './Menu.module.css'

export function Menu() {
  const id = useId()

  return (
    <>
      <button type="button" className={styles.button} popoverTarget={id} aria-label="Menu">
        <span aria-hidden>☰</span>
      </button>
      <div id={id} popover="auto" className={styles.menu}>
        <SoundSwitch />
        <InfoButton />
        <SettingsButton />
      </div>
    </>
  )
}
