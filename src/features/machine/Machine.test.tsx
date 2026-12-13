import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import { renderApp } from '../../test/render'

test('the machine at rest shows its payline symbols by name', async () => {
  renderApp()

  await waitFor(() =>
    expect(screen.getByRole('status', { name: 'Payline' })).toHaveTextContent(
      'Bell, Cherry, Orange',
    ),
  )
})
