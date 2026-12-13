import { Balance } from '../features/balance/Balance'
import { BetControls } from '../features/bet/BetControls'
import { Machine } from '../features/machine/Machine'
import { SpinButton } from '../features/spin/SpinButton'
import { TurboSwitch } from '../features/spin/TurboSwitch'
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
          <BetControls />
          <div className={styles.spin}>
            <TurboSwitch />
            <SpinButton />
          </div>
        </div>
      </main>
    </>
  )
}
