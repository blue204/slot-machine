import { expect, test } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { givenBalance, givenNextSpin } from '../../test/given'
import { renderApp } from '../../test/render'

const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const session = () => screen.getByRole('region', { name: 'Session' })
const stat = (name: string) => within(session()).getByRole('definition', { name })

const spin = async () => {
  await readyToSpin()
  await userEvent.click(spinButton())
  await readyToSpin()
}

test('the session panel tracks spins, total bet, total won and biggest win', async () => {
  givenBalance(1000)
  givenNextSpin(['bell', 'bell', 'bell'])
  givenNextSpin(['lemon', 'bell', 'plum'])
  givenNextSpin(['cherry', 'lemon', 'cherry'])
  renderApp()

  await spin()
  await spin()
  await spin()

  expect(stat('Spins')).toHaveTextContent('3')
  expect(stat('Total bet')).toHaveTextContent('15')
  expect(stat('Total won')).toHaveTextContent('110')
  expect(stat('Biggest win')).toHaveTextContent('100')
})

test('a losing session shows its net with a minus sign', async () => {
  givenBalance(1000)
  givenNextSpin(['lemon', 'bell', 'plum'])
  givenNextSpin(['cherry', 'lemon', 'cherry'])
  givenNextSpin(['lemon', 'lemon', 'lemon'])
  renderApp()

  await spin()
  await spin()
  await spin()

  expect(stat('Net')).toHaveTextContent('−5')
})

test('a winning session shows its net with a plus sign', async () => {
  givenBalance(1000)
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()

  await spin()

  expect(stat('Net')).toHaveTextContent('+95')
})

const lastSpins = () =>
  within(screen.getByRole('list', { name: 'Last spins' }))
    .getAllByRole('listitem')
    .map((item) => item.textContent)

test('the last 5 spins show their symbols and net, newest first', async () => {
  givenBalance(1000)
  givenNextSpin(['plum', 'plum', 'plum'])
  givenNextSpin(['bell', 'bell', 'bell'])
  givenNextSpin(['lemon', 'bell', 'plum'])
  givenNextSpin(['cherry', 'lemon', 'cherry'])
  givenNextSpin(['orange', 'orange', 'orange'])
  givenNextSpin(['lemon', 'lemon', 'lemon'])
  renderApp()

  await spin()
  await spin()
  await spin()
  await spin()
  await spin()
  await spin()

  expect(lastSpins()).toEqual([
    'Lemon, Lemon, Lemon−5',
    'Orange, Orange, Orange+25',
    'Cherry, Lemon, Cherry+5',
    'Lemon, Bell, Plum−5',
    'Bell, Bell, Bell+95',
  ])
})

test('a reload starts a fresh session', async () => {
  givenBalance(1000)
  givenNextSpin(['bell', 'bell', 'bell'])
  const { unmount } = renderApp()
  await spin()
  unmount()

  renderApp()
  await readyToSpin()

  expect(stat('Spins')).toHaveTextContent('0')
  expect(stat('Net')).toHaveTextContent('0')
  expect(screen.queryByRole('list', { name: 'Last spins' })).not.toBeInTheDocument()
})
