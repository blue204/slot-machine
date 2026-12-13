import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { givenBalance } from '../../test/given'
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
