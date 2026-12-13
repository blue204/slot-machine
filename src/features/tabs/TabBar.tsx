import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/store'
import { Paytable } from '../paytable/Paytable'
import { LastSpins, SessionNet, SessionStats } from '../session/SessionPanel'
import styles from './TabBar.module.css'
import { TABS, type Tab, selectOpenTab, tabToggled } from './tabsSlice'

const LABELS: Record<Tab, ReactNode> = {
  paytable: 'Paytable',
  session: (
    <>
      Session <SessionNet />
    </>
  ),
  lastSpins: 'Last spins',
}

const NEXT_INDEX: Record<string, (index: number) => number> = {
  ArrowRight: (index) => (index + 1) % TABS.length,
  ArrowLeft: (index) => (index - 1 + TABS.length) % TABS.length,
  Home: () => 0,
  End: () => TABS.length - 1,
}

export function TabBar() {
  const dispatch = useAppDispatch()
  const open = useAppSelector(selectOpenTab)
  const [focusable, setFocusable] = useState<Tab>(open ?? TABS[0])
  const tabs = useRef(new Map<Tab, HTMLButtonElement>())
  const id = useId()
  const tabId = (tab: Tab) => `${id}-${tab}-tab`
  const panelId = (tab: Tab) => `${id}-${tab}-panel`

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const next = NEXT_INDEX[event.key]
    if (!next) return
    event.preventDefault()
    const tab = TABS[next(index)]!
    setFocusable(tab)
    tabs.current.get(tab)?.focus()
  }

  return (
    <div className={styles.bar}>
      {open && (
        <div
          role="tabpanel"
          id={panelId(open)}
          aria-labelledby={tabId(open)}
          tabIndex={0}
          className={styles.panel}
        >
          {open === 'paytable' && <Paytable />}
          {open === 'session' && <SessionStats />}
          {open === 'lastSpins' && <LastSpins labelledBy={tabId(open)} />}
        </div>
      )}
      <div role="tablist" aria-label="Panels" className={styles.tabs}>
        {TABS.map((tab, index) => (
          <button
            key={tab}
            ref={(element) => {
              if (element) tabs.current.set(tab, element)
              else tabs.current.delete(tab)
            }}
            type="button"
            role="tab"
            id={tabId(tab)}
            aria-selected={open === tab}
            aria-controls={open === tab ? panelId(tab) : undefined}
            tabIndex={tab === focusable ? 0 : -1}
            className={styles.tab}
            onClick={() => {
              setFocusable(tab)
              dispatch(tabToggled(tab))
            }}
            onKeyDown={(event) => onKeyDown(event, index)}
          >
            {LABELS[tab]}
          </button>
        ))}
      </div>
    </div>
  )
}
