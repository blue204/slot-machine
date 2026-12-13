import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { givenNextSpin } from '../../test/given'
import { renderApp } from '../../test/render'

const turbo = () => screen.getByRole('button', { name: 'Turbo' })
const spinButton = () => screen.getByRole('button', { name: 'Spin' })

test('Turbo is a switch that starts off', async () => {
  renderApp()
  await waitFor(() => expect(spinButton()).toBeEnabled())

  expect(turbo()).toHaveAttribute('aria-pressed', 'false')
  await userEvent.click(turbo())
  expect(turbo()).toHaveAttribute('aria-pressed', 'true')
  await userEvent.click(turbo())
  expect(turbo()).toHaveAttribute('aria-pressed', 'false')
})

test('a Turbo spin still lands on the result', async () => {
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()
  await waitFor(() => expect(spinButton()).toBeEnabled())
  await userEvent.click(turbo())

  await userEvent.click(spinButton())

  await waitFor(() =>
    expect(screen.getByRole('status', { name: 'Payline' })).toHaveTextContent('Bell, Bell, Bell'),
  )
})
