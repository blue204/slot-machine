import { useEffect, useState } from 'react'
import { useLastSpin } from '../../app/api'
import styles from './SpinFailedToast.module.css'

const SHOWN_FOR_MS = 5000

export function SpinFailedToast() {
  const [, { isError, requestId }] = useLastSpin()
  const [dismissed, setDismissed] = useState<string>()

  useEffect(() => {
    const timer = isError
      ? window.setTimeout(() => setDismissed(requestId), SHOWN_FOR_MS)
      : undefined
    return () => window.clearTimeout(timer)
  }, [isError, requestId])

  if (!isError || dismissed === requestId) return null

  return (
    <div role="alert" className={styles.toast}>
      The spin failed. Your bet was returned.
    </div>
  )
}
