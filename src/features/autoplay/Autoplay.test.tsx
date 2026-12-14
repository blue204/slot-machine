import { expect, onTestFinished, test, vi } from 'vitest'
import { act, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Payline } from '../../contract/machine'
import {
  givenBalance,
  givenJackpot,
  givenNextSpin,
  givenNextSpinFails,
  givenNextSpinIsSlow,
} from '../../test/given'
import { renderApp } from '../../test/render'

const autoplay = () => screen.getByRole('button', { name: /Autoplay/ })
const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const balance = () => screen.getByRole('status', { name: 'Balance' })
const autoplayOff = () =>
  waitFor(() => expect(autoplay()).toHaveAttribute('aria-pressed', 'false'), { timeout: 3000 })

function givenNextSpins(count: number, payline: Payline = ['lemon', 'bell', 'plum']) {
  for (let i = 0; i < count; i++) givenNextSpin(payline)
}

async function givenTabHidden(hidden: boolean) {
  const visibility = vi
    .spyOn(document, 'visibilityState', 'get')
    .mockReturnValue(hidden ? 'hidden' : 'visible')
  onTestFinished(() => visibility.mockRestore())
  await act(async () => {
    document.dispatchEvent(new Event('visibilitychange'))
  })
}

async function waitLongerThanAPause() {
  await act(() => new Promise((resolve) => setTimeout(resolve, 800)))
}

test('Autoplay starts a run of 25 spins and shows the spins remaining', async () => {
  givenBalance(1000)
  givenNextSpins(2)
  givenNextSpinIsSlow(200)
  renderApp()
  await readyToSpin()

  await userEvent.click(autoplay())

  expect(autoplay()).toHaveAttribute('aria-pressed', 'true')
  expect(autoplay()).toHaveTextContent('25')
  expect(spinButton()).toBeDisabled()
  await waitFor(() => expect(autoplay()).toHaveTextContent('24'))
  await waitFor(() => expect(balance()).toHaveTextContent('990'))
  await userEvent.click(autoplay())
  await readyToSpin()
})

test('autoplay ends after its 25 spins', async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true })
  onTestFinished(() => {
    vi.useRealTimers()
  })
  givenBalance(1000)
  givenNextSpins(26)
  renderApp()
  await readyToSpin()

  await userEvent.click(autoplay())
  await act(() => vi.advanceTimersByTimeAsync(25 * 1000))

  await autoplayOff()
  expect(balance()).toHaveTextContent('875')
  expect(spinButton()).toBeEnabled()
})

test('tapping Autoplay again stops it', async () => {
  givenBalance(1000)
  givenNextSpins(2)
  renderApp()
  await readyToSpin()
  await userEvent.click(autoplay())
  await waitFor(() => expect(autoplay()).toHaveTextContent('24'))

  await userEvent.click(autoplay())

  expect(autoplay()).toHaveAttribute('aria-pressed', 'false')
  await waitLongerThanAPause()
  expect(balance()).toHaveTextContent('995')
  expect(spinButton()).toBeEnabled()
})

test('autoplay stops when the balance can no longer cover the bet', async () => {
  givenBalance(12)
  givenNextSpins(3)
  renderApp()
  await readyToSpin()

  await userEvent.click(autoplay())

  await autoplayOff()
  expect(balance()).toHaveTextContent('2')
  expect(autoplay()).toBeDisabled()
})

test('autoplay stops on a jackpot win', async () => {
  givenBalance(500)
  givenJackpot(12_000)
  givenNextSpin(['lucky-7', 'lucky-7', 'lucky-7'])
  givenNextSpins(2)
  renderApp()
  await readyToSpin()
  await userEvent.click(screen.getByRole('button', { name: 'Max bet' }))

  await userEvent.click(autoplay())

  await waitFor(() => expect(screen.getByRole('dialog', { name: 'Jackpot!' })).toBeInTheDocument())
  expect(autoplay()).toHaveAttribute('aria-pressed', 'false')
  await waitLongerThanAPause()
  expect(balance()).toHaveTextContent('12,401')
})

test('autoplay stops when a spin fails', async () => {
  givenBalance(1000)
  givenNextSpinFails()
  givenNextSpins(2)
  renderApp()
  await readyToSpin()

  await userEvent.click(autoplay())

  await screen.findByRole('alert')
  expect(autoplay()).toHaveAttribute('aria-pressed', 'false')
  await waitLongerThanAPause()
  expect(balance()).toHaveTextContent('1,000')
})

test('autoplay pauses while the tab is hidden and resumes when it is shown', async () => {
  givenBalance(1000)
  givenNextSpins(3)
  renderApp()
  await readyToSpin()
  await userEvent.click(autoplay())
  await waitFor(() => expect(autoplay()).toHaveTextContent('24'))

  await givenTabHidden(true)
  await waitLongerThanAPause()
  expect(balance()).toHaveTextContent('995')
  expect(autoplay()).toHaveTextContent('24')

  await givenTabHidden(false)
  await waitFor(() => expect(balance()).toHaveTextContent('990'))
  expect(autoplay()).toHaveAttribute('aria-pressed', 'true')
  await userEvent.click(autoplay())
  await readyToSpin()
})

test('the bet cannot be changed between autoplay spins', async () => {
  givenBalance(1000)
  givenNextSpins(2)
  renderApp()
  await readyToSpin()
  await userEvent.click(autoplay())
  await waitFor(() => expect(autoplay()).toHaveTextContent('24'))

  await userEvent.keyboard('{ArrowUp}')

  expect(screen.getByRole('status', { name: 'Bet' })).toHaveTextContent('5')
  expect(screen.getByRole('button', { name: 'Increase bet' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'Decrease bet' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'Max bet' })).toBeDisabled()
  await userEvent.click(autoplay())
  await readyToSpin()
})
