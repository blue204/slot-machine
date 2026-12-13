import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { App } from '../app/App'
import { makeStore } from '../app/store'

export function renderApp() {
  return render(
    <Provider store={makeStore()}>
      <App />
    </Provider>,
  )
}
