import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { givenLastSpin } from '../../test/given'
import { renderApp } from '../../test/render'

test('the machine rests on the last spin, announced by name', async () => {
  givenLastSpin(['bell', 'cherry', 'orange'])

  renderApp()

  await waitFor(() =>
    expect(screen.getByRole('status', { name: 'Payline' })).toHaveTextContent(
      'Bell, Cherry, Orange',
    ),
  )
})

test('the resting payline follows the last spin', async () => {
  givenLastSpin(['lucky-7', 'lemon', 'triple-bar'])

  renderApp()

  await waitFor(() =>
    expect(screen.getByRole('status', { name: 'Payline' })).toHaveTextContent(
      'Lucky 7, Lemon, Triple BAR',
    ),
  )
})
