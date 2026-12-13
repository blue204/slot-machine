import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { apiPaths } from '../../contract/api'
import { givenBalance, givenNextSpin, givenNextSpinIsSlow } from '../../test/given'
import { renderApp } from '../../test/render'

const balance = () => screen.getByRole('status', { name: 'Balance' })
const topUpButton = () => screen.queryByRole('button', { name: 'Top up 1,000 credits' })

test('a player below the smallest bet tops up 1,000 credits and can spin again', async () => {
  givenBalance(0)
  renderApp()

  await waitFor(() => expect(topUpButton()).toBeInTheDocument())
  await userEvent.click(topUpButton()!)

  await waitFor(() => expect(balance()).toHaveTextContent('1,000'))
  expect(topUpButton()).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Spin' })).toBeEnabled()
})

test('a player who can still cover the smallest bet is not offered a top-up', async () => {
  givenBalance(1)
  renderApp()

  await waitFor(() => expect(balance()).toHaveTextContent(/^1$/))
  expect(topUpButton()).not.toBeInTheDocument()
})

test('the top-up is offered only once the losing spin has landed', async () => {
  givenBalance(5)
  givenNextSpin(['lemon', 'bell', 'plum'])
  givenNextSpinIsSlow(300)
  renderApp()
  const spinButton = screen.getByRole('button', { name: 'Spin' })
  await waitFor(() => expect(spinButton).toBeEnabled())

  await userEvent.click(spinButton)

  await waitFor(() => expect(balance()).toHaveTextContent(/^0$/))
  expect(topUpButton()).not.toBeInTheDocument()
  await waitFor(() => expect(topUpButton()).toBeInTheDocument(), { timeout: 3000 })
})

test('the server refuses a top-up while the balance covers the smallest bet', async () => {
  givenBalance(1)
  const url = (path: string) => new URL(path, window.location.origin)

  const response = await fetch(url(apiPaths.topUp), { method: 'POST' })

  expect(response.status).toBe(422)
  expect(await response.json()).toEqual({
    error: 'Top up is only available below the smallest bet',
  })
  expect(await (await fetch(url(apiPaths.balance))).json()).toEqual({ balance: 1 })
})
