import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { apiPaths } from '../../contract/api'
import { givenBalance, givenLastSpin, givenNextSpin, givenNextSpinFails } from '../../test/given'
import { server } from '../../test/mockServer'
import { renderApp } from '../../test/render'

const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const balance = () => screen.getByRole('status', { name: 'Balance' })
const payline = () => screen.getByRole('status', { name: 'Payline' })
const win = () => screen.getByRole('status', { name: 'Win' })

test('a winning spin pays the combination and shows it under the reels', async () => {
  givenBalance(300)
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  await waitFor(() => expect(payline()).toHaveTextContent('Bell, Bell, Bell'))
  expect(win()).toHaveTextContent('100')
  expect(win()).toHaveTextContent('3 × Bell, middle line')
  expect(balance()).toHaveTextContent('395')
})

test('a losing spin takes the bet and leaves the win display empty', async () => {
  givenBalance(1000)
  givenNextSpin(['lemon', 'bell', 'plum'])
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  await waitFor(() => expect(payline()).toHaveTextContent('Lemon, Bell, Plum'))
  expect(win()).toBeEmptyDOMElement()
  expect(balance()).toHaveTextContent('995')
})

test('two Cherry anywhere on the payline pay any 2 Cherry', async () => {
  givenBalance(1000)
  givenNextSpin(['cherry', 'lemon', 'cherry'])
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  await waitFor(() => expect(win()).toHaveTextContent('Any 2 Cherry, middle line'))
  expect(win()).toHaveTextContent('10')
  expect(balance()).toHaveTextContent('1,005')
})

test('Space spins the reels', async () => {
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()
  await readyToSpin()

  await userEvent.keyboard(' ')

  await waitFor(() => expect(payline()).toHaveTextContent('Bell, Bell, Bell'))
})

test('while a spin is in progress the bet is taken and SPIN is disabled', async () => {
  server.use(http.post(apiPaths.spins, () => delay('infinite')))
  givenBalance(1000)
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  await waitFor(() => expect(balance()).toHaveTextContent('995'))
  expect(spinButton()).toBeDisabled()
})

test('after a reload the reels show the last result with no win on display', async () => {
  givenBalance(300)
  givenNextSpin(['bell', 'bell', 'bell'])
  const { unmount } = renderApp()
  await readyToSpin()
  await userEvent.click(spinButton())
  await waitFor(() => expect(win()).toHaveTextContent('100'))
  unmount()

  renderApp()

  await waitFor(() => expect(payline()).toHaveTextContent('Bell, Bell, Bell'))
  expect(win()).toBeEmptyDOMElement()
  expect(balance()).toHaveTextContent('395')
})

test('a failed spin gives the bet back, leaves the reels where they were and explains', async () => {
  server.use(http.post(apiPaths.spins, () => HttpResponse.error()))
  givenBalance(1000)
  givenLastSpin(['bell', 'bell', 'bell'])
  renderApp()

  await readyToSpin()
  await userEvent.click(spinButton())

  expect(await screen.findByRole('alert')).toHaveTextContent(
    'The spin failed. Your bet was returned.',
  )
  expect(balance()).toHaveTextContent('1,000')
  expect(payline()).toHaveTextContent('Bell, Bell, Bell')
  expect(win()).toBeEmptyDOMElement()
  expect(spinButton()).toBeEnabled()
})

test('a spin the mock server fails leaves the resting stops and balance unchanged', async () => {
  givenBalance(1000)
  givenLastSpin(['bell', 'bell', 'bell'])
  givenNextSpinFails()
  const { unmount } = renderApp()
  await readyToSpin()
  await userEvent.click(spinButton())
  await screen.findByRole('alert')
  unmount()

  renderApp()

  await waitFor(() => expect(balance()).toHaveTextContent('1,000'))
  expect(payline()).toHaveTextContent('Bell, Bell, Bell')
})
