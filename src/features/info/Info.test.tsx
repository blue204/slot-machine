import { expect, test } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../../test/render'

const infoButton = () => screen.getByRole('button', { name: 'Info' })
const infoDialog = () => screen.queryByRole('dialog', { name: 'How to play' })

async function openInfo() {
  renderApp()
  await waitFor(() => expect(screen.getByRole('button', { name: 'Spin' })).toBeEnabled())
  await userEvent.click(infoButton())
  return screen.getByRole('dialog', { name: 'How to play' })
}

test('Info explains the rules, the paytable and the RTP', async () => {
  const dialog = await openInfo()

  expect(dialog).toHaveTextContent(/middle row/i)
  expect(dialog).toHaveTextContent(/3 × Lucky 7 at max bet/i)
  const paytable = within(dialog).getByRole('table', { name: /Paytable/ })
  expect(within(paytable).getByRole('row', { name: '3 × Bell × 20' })).toBeInTheDocument()
  expect(within(paytable).getByRole('row', { name: 'Any 2 Cherry × 2' })).toBeInTheDocument()
  expect(dialog).toHaveTextContent(/RTP.*95%/)
})

test('Info and the footer say the backend is simulated in the browser', async () => {
  const dialog = await openInfo()

  expect(dialog).toHaveTextContent(/simulated in your browser/i)
  expect(screen.getByRole('contentinfo')).toHaveTextContent(/simulated in your browser/i)
})

test('Info opens as a modal dialog, takes focus and closes with Escape', async () => {
  const dialog = await openInfo()

  expect(dialog).toHaveAttribute('open')
  expect(dialog.contains(document.activeElement)).toBe(true)

  await userEvent.keyboard('{Escape}')

  expect(infoDialog()).not.toBeInTheDocument()
  expect(infoButton()).toHaveFocus()
})

test('the Close button closes Info', async () => {
  const dialog = await openInfo()

  await userEvent.click(within(dialog).getByRole('button', { name: 'Close' }))

  expect(infoDialog()).not.toBeInTheDocument()
})
