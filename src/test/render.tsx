import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { App } from '../app/App'
import { makeStore } from '../app/store'
import { SoundProvider } from '../features/sound/SoundProvider'
import { createSilentSound } from './silentSound'

export function renderApp() {
  const sound = createSilentSound()
  const result = render(
    <Provider store={makeStore()}>
      <SoundProvider sound={sound}>
        <App />
      </SoundProvider>
    </Provider>,
  )
  return { ...result, sound }
}
