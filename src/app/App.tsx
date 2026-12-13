import { AutoplayButton } from '../features/autoplay/AutoplayButton'
import { Balance } from '../features/balance/Balance'
import { TopUpButton } from '../features/balance/TopUpButton'
import { BetControls } from '../features/bet/BetControls'
import { InfoButton } from '../features/info/InfoButton'
import { Jackpot } from '../features/jackpot/Jackpot'
import { JackpotCelebration } from '../features/jackpot/JackpotCelebration'
import { Machine } from '../features/machine/Machine'
import { Paytable } from '../features/paytable/Paytable'
import { SettingsButton } from '../features/settings/SettingsButton'
import { SessionPanel } from '../features/session/SessionPanel'
import { TimePlayed } from '../features/session/TimePlayed'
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
      <header className={styles.topBar}>
        <h1>Lucky Reels</h1>
        <Jackpot />
        <TimePlayed />
        <SoundSwitch />
        <InfoButton />
        <SettingsButton />
      </header>
      <main>
        <div className={styles.cabinet}>
          <Machine />
          <div className={styles.side}>
            <Paytable />
            <SessionPanel />
          </div>
        </div>
        <div className={styles.controls}>
          <Balance />
          <TopUpButton />
          <BetControls />
          <div className={styles.spin}>
            <AutoplayButton />
            <SpinButton />
            <TurboSwitch />
          </div>
        </div>
      </main>
      <footer className={styles.footer}>
        Play-money demo. The backend is simulated in your browser.
      </footer>
      <SpinFailedToast />
      <JackpotCelebration />
    </>
  )
}
