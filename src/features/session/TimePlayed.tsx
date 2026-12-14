import { useId } from 'react'
import { formatDuration } from '../../app/format'
import styles from './TimePlayed.module.css'
import { useTimePlayed } from './useTimePlayed'

export function TimePlayed() {
  const playedMs = useTimePlayed()
  const labelId = useId()

  return (
    <div className={styles.timePlayed}>
      <span id={labelId} className={styles.label}>
        Time played
      </span>
      <span role="timer" aria-labelledby={labelId} className={styles.time}>
        {formatDuration(playedMs)}
      </span>
    </div>
  )
}
