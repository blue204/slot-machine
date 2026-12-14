import { expect, test } from 'vitest'
import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { givenBalance, givenNextSpin } from '../../test/given'
import { renderApp } from '../../test/render'
import { givenPhone } from '../../test/viewport'

const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const tabs = () => screen.getAllByRole('tab')
const tab = (name: string | RegExp) => screen.getByRole('tab', { name })

test('on a phone the panels sit in a bottom tab bar, all closed', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()

  expect(screen.getByRole('tablist', { name: 'Panels' })).toBeInTheDocument()
  expect(tabs().map((element) => element.textContent)).toEqual([
    'Paytable',
    'Session 0',
    'Last spins',
  ])
  expect(tabs().every((element) => element.getAttribute('aria-selected') === 'false')).toBe(true)
  expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument()
  expect(screen.queryByRole('table', { name: /Paytable/ })).not.toBeInTheDocument()
  expect(screen.queryByRole('region', { name: 'Session' })).not.toBeInTheDocument()
})

test('tapping a tab opens its panel and tapping it again closes it', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()

  await userEvent.click(tab('Paytable'))

  expect(tab('Paytable')).toHaveAttribute('aria-selected', 'true')
  const panel = screen.getByRole('tabpanel', { name: 'Paytable' })
  expect(within(panel).getByRole('table', { name: /Paytable/ })).toBeInTheDocument()

  await userEvent.click(tab('Last spins'))

  expect(tab('Paytable')).toHaveAttribute('aria-selected', 'false')
  expect(screen.getByRole('tabpanel', { name: 'Last spins' })).toHaveTextContent('No spins yet')

  await userEvent.click(tab('Last spins'))

  expect(tab('Last spins')).toHaveAttribute('aria-selected', 'false')
  expect(screen.queryByRole('tabpanel')).not.toBeInTheDocument()
})

test('the Session tab shows the net, and its panel the session totals', async () => {
  givenBalance(1000)
  givenNextSpin(['bell', 'bell', 'bell'])
  givenPhone()
  renderApp()
  await readyToSpin()

  await userEvent.click(spinButton())
  await readyToSpin()

  expect(tab(/Session/)).toHaveTextContent('Session +95')
  await userEvent.click(tab(/Session/))
  const panel = screen.getByRole('tabpanel', { name: /Session/ })
  expect(within(panel).getByRole('definition', { name: 'Total won' })).toHaveTextContent('100')
  await userEvent.click(tab('Last spins'))
  expect(screen.getByRole('list', { name: 'Last spins' })).toHaveTextContent('Bell, Bell, Bell+95')
})

test('arrow keys move between tabs and Enter opens one', async () => {
  givenPhone()
  renderApp()
  await readyToSpin()
  tab('Paytable').focus()

  await userEvent.keyboard('{ArrowRight}')
  expect(tab(/Session/)).toHaveFocus()
  await userEvent.keyboard('{ArrowRight}{ArrowRight}')
  expect(tab('Paytable')).toHaveFocus()
  await userEvent.keyboard('{ArrowLeft}')
  expect(tab('Last spins')).toHaveFocus()
  expect(tabs().map((element) => element.tabIndex)).toEqual([-1, -1, 0])

  await userEvent.keyboard('{Enter}')

  expect(screen.getByRole('tabpanel', { name: 'Last spins' })).toBeInTheDocument()
})
