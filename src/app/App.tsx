import { Balance } from '../features/balance/Balance'
import { Machine } from '../features/machine/Machine'
import { SpinButton } from '../features/spin/SpinButton'
import { SymbolSprite } from '../features/symbols/SymbolSprite'
import styles from './App.module.css'

export function App() {
  return (
    <>
      <SymbolSprite />
      <main>
        <h1>Lucky Reels</h1>
        <Machine />
        <div className={styles.controls}>
          <Balance />
          <SpinButton />
        </div>
      </main>
    </>
  )
}
