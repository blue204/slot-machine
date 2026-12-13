import { expect, test } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { delay, http } from 'msw'
import { apiPaths } from '../../contract/api'
import { givenNextSpin } from '../../test/given'
import { server } from '../../test/mockServer'
import { renderApp } from '../../test/render'

const ready = () =>
  waitFor(() => expect(screen.getByRole('button', { name: 'Spin' })).toBeEnabled())

const paytableRows = async () => {
  const table = await screen.findByRole('table', { name: /Paytable/ })
  return within(table)
    .getAllByRole('row')
    .slice(1)
    .map((row) => row.textContent)
}

test('the paytable lists every combination with its win at the current bet', async () => {
  renderApp()

  expect(await paytableRows()).toEqual([
    '3 × Lucky 7500',
    '3 × Triple BAR250',
    '3 × Double BAR125',
    '3 × Bell100',
    '3 × BAR50',
    '3 × Plum40',
    '3 × Orange30',
    '3 × Cherry25',
    'Any 2 Cherry10',
  ])
})

test('the wins follow the bet', async () => {
  renderApp()
  await ready()

  await userEvent.click(screen.getByRole('button', { name: 'Increase bet' }))

  const rows = await paytableRows()
  expect(rows[0]).toBe('3 × Lucky 71,000')
  expect(rows.at(-1)).toBe('Any 2 Cherry20')
})

test('the heading says the paytable covers the middle line at the current bet', async () => {
  renderApp()
  await ready()

  expect(screen.getByRole('table', { name: 'Paytable — middle line, bet 5' })).toBeVisible()

  await userEvent.click(screen.getByRole('button', { name: 'Max bet' }))

  expect(screen.getByRole('table', { name: 'Paytable — middle line, bet 100' })).toBeVisible()
})

const justWon = () =>
  within(screen.getByRole('table', { name: /Paytable/ }))
    .queryAllByRole('row')
    .filter((row) => row.getAttribute('aria-current') === 'true')
    .map((row) => row.textContent)

test('the combination just won is highlighted until the next spin', async () => {
  givenNextSpin(['bell', 'bell', 'bell'])
  renderApp()
  await ready()

  await userEvent.click(screen.getByRole('button', { name: 'Spin' }))
  await waitFor(() => expect(justWon()).toEqual(['3 × Bell100']))

  server.use(http.post(apiPaths.spins, () => delay('infinite')))
  await userEvent.click(screen.getByRole('button', { name: 'Spin' }))

  await waitFor(() => expect(justWon()).toEqual([]))
})

test('after a reload nothing is highlighted', async () => {
  givenNextSpin(['bell', 'bell', 'bell'])
  const { unmount } = renderApp()
  await ready()
  await userEvent.click(screen.getByRole('button', { name: 'Spin' }))
  await waitFor(() => expect(justWon()).toEqual(['3 × Bell100']))
  unmount()

  renderApp()
  await ready()

  expect(justWon()).toEqual([])
})
