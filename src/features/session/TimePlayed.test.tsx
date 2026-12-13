import { act, screen } from '@testing-library/react'
import { expect, onTestFinished, test, vi } from 'vitest'
import { renderApp } from '../../test/render'

const timePlayed = () => screen.getByRole('timer', { name: 'Time played' })

const givenFakeClock = () => {
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'Date'] })
  onTestFinished(() => {
    vi.useRealTimers()
  })
}

const playFor = (ms: number) =>
  act(async () => {
    vi.advanceTimersByTime(ms)
  })

const setTabHidden = async (hidden: boolean) => {
  const visibility = vi
    .spyOn(document, 'visibilityState', 'get')
    .mockReturnValue(hidden ? 'hidden' : 'visible')
  onTestFinished(() => visibility.mockRestore())
  await act(async () => {
    document.dispatchEvent(new Event('visibilitychange'))
  })
}

test('time played counts up in the top bar', async () => {
  givenFakeClock()
  renderApp()

  expect(timePlayed()).toHaveTextContent('0:00')
  await playFor(65_000)
  expect(timePlayed()).toHaveTextContent('1:05')
  await playFor(3_600_000)
  expect(timePlayed()).toHaveTextContent('1:01:05')
})

test('time played pauses while the tab is hidden', async () => {
  givenFakeClock()
  renderApp()
  await playFor(10_000)

  await setTabHidden(true)
  await playFor(60_000)
  expect(timePlayed()).toHaveTextContent('0:10')

  await setTabHidden(false)
  await playFor(5_000)
  expect(timePlayed()).toHaveTextContent('0:15')
})
