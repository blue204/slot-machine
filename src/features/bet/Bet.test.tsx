import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { delay, http } from 'msw'
import { apiPaths } from '../../contract/api'
import { givenBalance, givenNextSpin } from '../../test/given'
import { server } from '../../test/mockServer'
import { renderApp } from '../../test/render'

const bet = () => screen.getByRole('status', { name: 'Bet' })
const balance = () => screen.getByRole('status', { name: 'Balance' })
const win = () => screen.getByRole('status', { name: 'Win' })
const button = (name: string) => screen.getByRole('button', { name })
const ready = () =>
  waitFor(() => {
    expect(button('Spin')).toBeEnabled()
    expect(button('Max bet')).toBeEnabled()
  })

test('the bet starts at 5 and + and − move one step on the bet ladder', async () => {
  renderApp()
  await ready()
  expect(bet()).toHaveTextContent('5')

  await userEvent.click(button('Increase bet'))
  expect(bet()).toHaveTextContent('10')

  await userEvent.click(button('Decrease bet'))
  await userEvent.click(button('Decrease bet'))
  expect(bet()).toHaveTextContent('2')
})

test('− is disabled at the smallest bet', async () => {
  renderApp()
  await ready()

  await userEvent.click(button('Decrease bet'))
  await userEvent.click(button('Decrease bet'))

  expect(bet()).toHaveTextContent('1')
  expect(button('Decrease bet')).toBeDisabled()
})

test('MAX jumps to the max bet, where + and MAX are disabled', async () => {
  renderApp()
  await ready()

  await userEvent.click(button('Max bet'))

  expect(bet()).toHaveTextContent('100')
  expect(button('Increase bet')).toBeDisabled()
  expect(button('Max bet')).toBeDisabled()
})

test('arrow keys change the bet', async () => {
  renderApp()
  await ready()

  await userEvent.keyboard('{ArrowUp}{ArrowUp}')
  expect(bet()).toHaveTextContent('25')

  await userEvent.keyboard('{ArrowDown}')
  expect(bet()).toHaveTextContent('10')
})

test('a spin pays its multiplier times the chosen bet', async () => {
  givenBalance(1000)
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()
  await ready()
  await userEvent.click(button('Increase bet'))

  await userEvent.click(button('Spin'))

  await waitFor(() => expect(win()).toHaveTextContent('200'))
  expect(balance()).toHaveTextContent('1,190')
})

test('betting controls are locked while the reels spin', async () => {
  server.use(http.post(apiPaths.spins, () => delay('infinite')))
  renderApp()
  await ready()

  await userEvent.click(button('Spin'))

  await waitFor(() => expect(button('Increase bet')).toBeDisabled())
  expect(button('Decrease bet')).toBeDisabled()
  expect(button('Max bet')).toBeDisabled()
})

test('SPIN is disabled when the balance cannot cover the bet', async () => {
  givenBalance(20)
  renderApp()
  await ready()

  await userEvent.click(button('Max bet'))

  expect(button('Spin')).toBeDisabled()
})
