import { type ReactNode, useState } from 'react'
import { Dialog } from './Dialog'
import styles from './TopBarButton.module.css'

export function DialogButton({
  icon,
  label,
  title,
  children,
}: {
  icon: string
  label: string
  title: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className={styles.button} onClick={() => setOpen(true)}>
        <span className={styles.icon} aria-hidden>
          {icon}
        </span>
        {label}
      </button>
      {open && (
        <Dialog title={title} onClose={() => setOpen(false)}>
          {children}
        </Dialog>
      )}
    </>
  )
}
