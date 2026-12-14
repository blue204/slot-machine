import { AutoplayButton } from '../features/autoplay/AutoplayButton'
import { Balance } from '../features/balance/Balance'
import { TopUpButton } from '../features/balance/TopUpButton'
import { BetControls } from '../features/bet/BetControls'
import { InfoButton } from '../features/info/InfoButton'
import { Jackpot } from '../features/jackpot/Jackpot'
import { JackpotCelebration } from '../features/jackpot/JackpotCelebration'
import { Machine } from '../features/machine/Machine'
import { Menu } from '../features/menu/Menu'
import { Paytable } from '../features/paytable/Paytable'
import { SettingsButton } from '../features/settings/SettingsButton'
import { SessionPanel } from '../features/session/SessionPanel'
import { TimePlayed } from '../features/session/TimePlayed'
import { SoundSwitch } from '../features/sound/SoundSwitch'
import { SpinButton } from '../features/spin/SpinButton'
import { SpinFailedToast } from '../features/spin/SpinFailedToast'
import { TurboSwitch } from '../features/spin/TurboSwitch'
import { SymbolSprite } from '../features/symbols/SymbolSprite'
import { TabBar } from '../features/tabs/TabBar'
import styles from './App.module.css'
import { useIsPhone } from './useMediaQuery'

export function App() {
  const phone = useIsPhone()

  return (
    <>
      <SymbolSprite />
      <header className={styles.topBar}>
        <h1>Lucky Reels</h1>
        <Jackpot />
        <TimePlayed />
        {phone ? (
          <Menu />
        ) : (
          <>
            <SoundSwitch />
            <InfoButton />
            <SettingsButton />
          </>
        )}
      </header>
      <main>
        {phone ? (
          <Machine />
        ) : (
          <div className={styles.cabinet}>
            <div className={styles.paytable}>
              <Paytable />
            </div>
            <div className={styles.machine}>
              <Machine />
            </div>
            <div className={styles.session}>
              <SessionPanel />
            </div>
          </div>
        )}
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
      {phone && <TabBar />}
      <footer className={styles.footer}>
        Play-money demo. The backend is simulated in your browser.
      </footer>
      <SpinFailedToast />
      <JackpotCelebration />
    </>
  )
}
