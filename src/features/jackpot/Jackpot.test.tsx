import { expect, test } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { givenBalance, givenJackpot, givenNextSpin } from '../../test/given'
import { renderApp } from '../../test/render'

const jackpot = () => screen.getByRole('status', { name: 'Progressive jackpot' })
const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const balance = () => screen.getByRole('status', { name: 'Balance' })
const win = () => screen.getByRole('status', { name: 'Win' })
const celebration = () => screen.queryByRole('dialog', { name: 'Jackpot!' })

async function spinAtMaxBet() {
  await readyToSpin()
  await userEvent.click(screen.getByRole('button', { name: 'Max bet' }))
  await userEvent.click(spinButton())
}

test('the top bar shows the progressive jackpot with two decimals', async () => {
  renderApp()

  await waitFor(() => expect(jackpot()).toHaveTextContent('10,000.00'))
  expect(screen.getByRole('banner')).toContainElement(jackpot())
})

test('every spin adds 1% of the bet to the jackpot', async () => {
  givenJackpot(12_345.67)
  givenNextSpin(['lemon', 'bell', 'plum'])
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  await waitFor(() => expect(jackpot()).toHaveTextContent('12,345.72'))
})

test('3 × Lucky 7 at max bet pays the jackpot in whole credits and resets it to 10,000', async () => {
  givenBalance(500)
  givenJackpot(12_345.67)
  givenNextSpin(['lucky-7', 'lucky-7', 'lucky-7'])
  renderApp()

  await spinAtMaxBet()

  await waitFor(() => expect(celebration()).toBeInTheDocument())
  expect(within(celebration()!).getByText('12,346')).toBeInTheDocument()
  expect(balance()).toHaveTextContent(/^12,746$/)
  expect(jackpot()).toHaveTextContent('10,000.00')
})

test('3 × Lucky 7 below max bet pays the normal ×100 win', async () => {
  givenBalance(500)
  givenJackpot(12_345.67)
  givenNextSpin(['lucky-7', 'lucky-7', 'lucky-7'])
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  await waitFor(() => expect(win()).toHaveTextContent('500'))
  expect(win()).toHaveTextContent('3 × Lucky 7, middle line')
  expect(balance()).toHaveTextContent('995')
  expect(jackpot()).toHaveTextContent('12,345.72')
  expect(celebration()).not.toBeInTheDocument()
})

test('a tap dismisses the jackpot celebration', async () => {
  givenBalance(500)
  givenNextSpin(['lucky-7', 'lucky-7', 'lucky-7'])
  renderApp()
  await spinAtMaxBet()
  await waitFor(() => expect(celebration()).toBeInTheDocument())

  await userEvent.click(within(celebration()!).getByRole('button'))

  expect(celebration()).not.toBeInTheDocument()
})

test('Escape dismisses the jackpot celebration', async () => {
  givenBalance(500)
  givenNextSpin(['lucky-7', 'lucky-7', 'lucky-7'])
  renderApp()
  await spinAtMaxBet()
  await waitFor(() => expect(celebration()).toBeInTheDocument())

  await userEvent.keyboard('{Escape}')

  expect(celebration()).not.toBeInTheDocument()
})

test('the jackpot survives a reload', async () => {
  givenJackpot(12_345.67)
  givenNextSpin(['lemon', 'bell', 'plum'])
  const { unmount } = renderApp()
  await readyToSpin()
  await userEvent.click(spinButton())
  await waitFor(() => expect(jackpot()).toHaveTextContent('12,345.72'))
  unmount()

  renderApp()

  await waitFor(() => expect(jackpot()).toHaveTextContent('12,345.72'))
})
