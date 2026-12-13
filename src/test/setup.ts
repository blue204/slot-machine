import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll } from 'vitest'
import { scriptedRandom, server } from './mockServer'
import { finishingAnimation, prefersReducedMotion, resetMotion } from './motion'

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => {
  cleanup()
  server.resetHandlers()
  localStorage.clear()
  scriptedRandom.reset()
  resetMotion()
})
afterAll(() => server.close())

Object.defineProperty(window, 'matchMedia', {
  value: (query: string) => ({
    matches: query === '(prefers-reduced-motion: reduce)' && prefersReducedMotion(),
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
})

Object.defineProperty(Element.prototype, 'animate', { value: finishingAnimation })
