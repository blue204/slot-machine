import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { App } from './app/App'
import { makeStore } from './app/store'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root element')

const { startMockServer } = await import('./server/browser')
await startMockServer()

createRoot(root).render(
  <StrictMode>
    <Provider store={makeStore()}>
      <App />
    </Provider>
  </StrictMode>,
)
