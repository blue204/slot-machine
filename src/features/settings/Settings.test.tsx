import { expect, test } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  givenBalance,
  givenJackpot,
  givenLastSpin,
  givenNextSpin,
  givenNextSpinIsSlow,
} from '../../test/given'
import { givenMotion } from '../../test/motion'
import { renderApp } from '../../test/render'

const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const settingsButton = () => screen.getByRole('button', { name: 'Settings' })
const settingsDialog = () => screen.queryByRole('dialog', { name: 'Settings' })
const balance = () => screen.getByRole('status', { name: 'Balance' })
const jackpot = () => screen.getByRole('status', { name: 'Progressive jackpot' })
const autoplay = () => screen.getByRole('button', { name: /Autoplay/ })
const turbo = () => screen.getByRole('button', { name: 'Turbo' })
const win = () => screen.getByRole('status', { name: 'Win' })
const machine = () => screen.getByRole('region', { name: 'Slot machine' })
const payline = () => screen.getByRole('status', { name: 'Payline' })

async function openSettings() {
  await readyToSpin()
  await userEvent.click(settingsButton())
  return screen.getByRole('dialog', { name: 'Settings' })
}

test('reset restores 1,000 credits and a 10,000 jackpot and leaves the reels where they rest', async () => {
  givenBalance(37)
  givenJackpot(12_345.67)
  givenLastSpin(['bell', 'plum', 'orange'])
  renderApp()
  const dialog = await openSettings()

  await userEvent.click(within(dialog).getByRole('button', { name: 'Reset balance and jackpot' }))

  await waitFor(() => expect(balance()).toHaveTextContent('1,000'))
  expect(jackpot()).toHaveTextContent('10,000.00')
  expect(payline()).toHaveTextContent('Bell, Plum, Orange')
})

test('a reset is kept across visits', async () => {
  givenBalance(37)
  givenJackpot(12_345.67)
  const firstVisit = renderApp()
  const dialog = await openSettings()
  await userEvent.click(within(dialog).getByRole('button', { name: 'Reset balance and jackpot' }))
  await waitFor(() => expect(balance()).toHaveTextContent('1,000'))
  firstVisit.unmount()

  renderApp()

  await waitFor(() => expect(balance()).toHaveTextContent('1,000'))
  expect(jackpot()).toHaveTextContent('10,000.00')
})

test('Settings opens as a modal dialog and closes with Escape', async () => {
  renderApp()
  const dialog = await openSettings()
  expect(dialog).toHaveAttribute('open')
  expect(dialog.contains(document.activeElement)).toBe(true)

  await userEvent.keyboard('{Escape}')

  expect(settingsDialog()).not.toBeInTheDocument()
  expect(settingsButton()).toHaveFocus()
})

test('the autoplay length is 25 by default and can be set to 10, 50 or 100', async () => {
  givenNextSpin(['lemon', 'bell', 'plum'])
  givenNextSpinIsSlow(200)
  renderApp()
  const dialog = await openSettings()
  const length = within(dialog).getByRole('radiogroup', { name: 'Autoplay length' })
  expect(
    within(length)
      .getAllByRole('radio')
      .map((radio) => radio.getAttribute('value')),
  ).toEqual(['10', '25', '50', '100'])
  expect(within(length).getByRole('radio', { name: '25' })).toBeChecked()

  await userEvent.click(within(length).getByRole('radio', { name: '10' }))
  await userEvent.keyboard('{Escape}')
  await userEvent.click(autoplay())

  expect(autoplay()).toHaveTextContent('10')
  await userEvent.click(autoplay())
  await readyToSpin()
})

test('settings are kept across visits', async () => {
  const firstVisit = renderApp()
  const dialog = await openSettings()
  await userEvent.click(within(dialog).getByRole('radio', { name: '50' }))
  firstVisit.unmount()

  renderApp()
  const reopened = await openSettings()

  expect(within(reopened).getByRole('radio', { name: '50' })).toBeChecked()
})

test('with Turbo by default on, every visit starts with Turbo on', async () => {
  const firstVisit = renderApp()
  const dialog = await openSettings()
  const turboByDefault = within(dialog).getByRole('checkbox', { name: 'Turbo by default' })
  expect(turboByDefault).not.toBeChecked()

  await userEvent.click(turboByDefault)
  firstVisit.unmount()
  renderApp()

  await readyToSpin()
  expect(turbo()).toHaveAttribute('aria-pressed', 'true')
})

test('Reduce motion in Settings fades to the result even when the system allows motion', async () => {
  givenMotion()
  givenNextSpin(['double-bar', 'double-bar', 'double-bar'])
  renderApp()
  const dialog = await openSettings()
  const reduceMotion = within(dialog).getByRole('checkbox', { name: 'Reduce motion' })
  expect(reduceMotion).not.toBeChecked()

  await userEvent.click(reduceMotion)
  await userEvent.keyboard('{Escape}')
  await userEvent.click(turbo())
  await userEvent.click(spinButton())

  await waitFor(() => expect(win()).toHaveTextContent('3 × Double BAR, middle line'))
  expect(win()).toHaveTextContent(/^125 /)
  expect(machine()).toHaveAttribute('data-lights', 'still')
})
