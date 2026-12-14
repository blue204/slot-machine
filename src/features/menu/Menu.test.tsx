import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../../test/render'
import { givenPhone } from '../../test/viewport'

const readyToSpin = () =>
  waitFor(() => expect(screen.getByRole('button', { name: 'Spin' })).toBeEnabled())
const menuButton = () => screen.getByRole('button', { name: 'Menu' })

test('on a phone Sound, Info and Settings are tucked into the ☰ menu', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()

  expect(screen.queryByRole('button', { name: 'Sound' })).not.toBeInTheDocument()

  await userEvent.click(menuButton())

  expect(screen.getByRole('button', { name: 'Sound' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Info' })).toBeVisible()
  expect(screen.getByRole('button', { name: 'Settings' })).toBeVisible()
})

test('Info from the ☰ menu opens the How to play dialog', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()

  await userEvent.click(menuButton())
  await userEvent.click(screen.getByRole('button', { name: 'Info' }))

  expect(screen.getByRole('dialog', { name: 'How to play' })).toBeVisible()
})

test('Sound in the ☰ menu still switches sound off', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()

  await userEvent.click(menuButton())
  await userEvent.click(screen.getByRole('button', { name: 'Sound' }))

  expect(screen.getByRole('button', { name: 'Sound' })).toHaveAttribute('aria-pressed', 'false')
})

test('closing a dialog opened from the ☰ menu returns focus to the Menu button', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()
  await userEvent.click(menuButton())
  await userEvent.click(screen.getByRole('button', { name: 'Settings' }))

  await userEvent.keyboard('{Escape}')

  expect(screen.queryByRole('dialog', { name: 'Settings' })).not.toBeInTheDocument()
  expect(menuButton()).toHaveFocus()
})
