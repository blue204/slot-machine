import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { givenWallet } from '../test/given'
import { renderApp } from '../test/render'

const balance = () => screen.getByRole('status', { name: 'Balance' })

test('a new player starts with a balance of 1,000 credits', async () => {
  renderApp()

  await waitFor(() => expect(balance()).toHaveTextContent('1,000'))
})

test('a returning player sees the balance kept by the server', async () => {
  givenWallet({ balance: 1245 })

  renderApp()

  await waitFor(() => expect(balance()).toHaveTextContent('1,245'))
})
