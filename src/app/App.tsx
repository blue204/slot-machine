import { Machine } from '../features/machine/Machine'
import { SymbolSprite } from '../features/symbols/SymbolSprite'
import { Balance } from '../features/balance/Balance'

export function App() {
  return (
    <>
      <SymbolSprite />
      <main>
        <h1>Lucky Reels</h1>
        <Machine />
        <Balance />
      </main>
    </>
  )
}
