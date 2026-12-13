import { Balance } from '../features/balance/Balance'
import { TopUpButton } from '../features/balance/TopUpButton'
import { BetControls } from '../features/bet/BetControls'
import { Machine } from '../features/machine/Machine'
import { Paytable } from '../features/paytable/Paytable'
import { SoundSwitch } from '../features/sound/SoundSwitch'
import { SpinButton } from '../features/spin/SpinButton'
import { SpinFailedToast } from '../features/spin/SpinFailedToast'
import { TurboSwitch } from '../features/spin/TurboSwitch'
import { SymbolSprite } from '../features/symbols/SymbolSprite'
import styles from './App.module.css'

export function App() {
  return (
    <>
      <SymbolSprite />
      <main>
        <header className={styles.topBar}>
          <h1>Lucky Reels</h1>
          <SoundSwitch />
        </header>
        <div className={styles.cabinet}>
          <Machine />
          <Paytable />
        </div>
        <div className={styles.controls}>
          <Balance />
          <TopUpButton />
          <BetControls />
          <div className={styles.spin}>
            <TurboSwitch />
            <SpinButton />
          </div>
        </div>
      </main>
      <SpinFailedToast />
    </>
  )
}
