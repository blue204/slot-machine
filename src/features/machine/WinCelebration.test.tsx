import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { givenNextSpin } from '../../test/given'
import { givenMotion } from '../../test/motion'
import { renderApp } from '../../test/render'

const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const win = () => screen.getByRole('status', { name: 'Win' })
const machine = () => screen.getByRole('region', { name: 'Slot machine' })
const shownWin = () =>
  Number(
    win()
      .textContent.match(/^[\d,]+/)?.[0]
      .replace(',', '') ?? 0,
  )

const spinWithTurbo = async () => {
  await waitFor(() => expect(spinButton()).toBeEnabled())
  await userEvent.click(screen.getByRole('button', { name: 'Turbo' }))
  await userEvent.click(spinButton())
}

test('the win display counts up to the win amount', async () => {
  givenMotion()
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()

  await spinWithTurbo()

  await waitFor(() => expect(win()).toHaveTextContent('3 × Bell, middle line'))
  await waitFor(() => expect(shownWin()).toBeGreaterThan(0), { timeout: 3000 })
  expect(shownWin()).toBeLessThan(100)
  await waitFor(() => expect(shownWin()).toBe(100), { timeout: 3000 })
})

test('a win of 25 × bet sets the marquee lights chasing', async () => {
  givenMotion()
  givenNextSpin(['double-bar', 'double-bar', 'double-bar'])
  renderApp()

  await spinWithTurbo()

  await waitFor(() => expect(win()).toHaveTextContent('3 × Double BAR, middle line'))
  expect(machine()).toHaveAttribute('data-lights', 'chasing')
})

test('a smaller win leaves the marquee lights still', async () => {
  givenMotion()
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()

  await spinWithTurbo()

  await waitFor(() => expect(win()).toHaveTextContent('3 × Bell, middle line'))
  expect(machine()).toHaveAttribute('data-lights', 'still')
})

test('with reduced motion a big win appears at once and the lights stay still', async () => {
  givenNextSpin(['double-bar', 'double-bar', 'double-bar'])
  renderApp()

  await spinWithTurbo()

  await waitFor(() => expect(win()).toHaveTextContent('3 × Double BAR, middle line'))
  expect(shownWin()).toBe(125)
  expect(machine()).toHaveAttribute('data-lights', 'still')
})
