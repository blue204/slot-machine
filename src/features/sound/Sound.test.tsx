import { expect, test } from 'vitest'
import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HttpResponse, delay, http } from 'msw'
import { apiPaths } from '../../contract/api'
import { givenBalance, givenNextSpin } from '../../test/given'
import { server } from '../../test/mockServer'
import { renderApp } from '../../test/render'

const soundButton = () => screen.getByRole('button', { name: 'Sound' })
const spinButton = () => screen.getByRole('button', { name: 'Spin' })
const readyToSpin = () => waitFor(() => expect(spinButton()).toBeEnabled())
const payline = () => screen.getByRole('status', { name: 'Payline' })
const win = () => screen.getByRole('status', { name: 'Win' })

test('sound is on by default and the button switches it off and on', async () => {
  renderApp()
  await waitFor(() => expect(soundButton()).toHaveAttribute('aria-pressed', 'true'))

  await userEvent.click(soundButton())
  expect(soundButton()).toHaveAttribute('aria-pressed', 'false')
  await userEvent.click(soundButton())
  expect(soundButton()).toHaveAttribute('aria-pressed', 'true')
})

test('switching sound off is kept across visits', async () => {
  const firstVisit = renderApp()
  await waitFor(() => expect(soundButton()).toBeInTheDocument())
  await userEvent.click(soundButton())
  firstVisit.unmount()

  renderApp()

  await waitFor(() => expect(soundButton()).toHaveAttribute('aria-pressed', 'false'))
})

test('sound starts only after the first interaction', async () => {
  const { sound } = renderApp()
  await waitFor(() => expect(soundButton()).toBeInTheDocument())
  expect(sound.unlocked).toBe(false)

  await userEvent.click(screen.getByRole('button', { name: 'Turbo' }))

  expect(sound.unlocked).toBe(true)
})

test('a winning spin ticks, stops each reel and plays the win jingle', async () => {
  givenNextSpin(['bell', 'bell', 'bell'])
  const { sound } = renderApp()
  await readyToSpin()

  await userEvent.click(spinButton())

  await waitFor(() => expect(win()).toHaveTextContent('3 × Bell'))
  expect(sound.heard).toEqual(['ticking', 'reel-stop', 'reel-stop', 'reel-stop', 'silence', 'win'])
})

test('a losing spin plays no jingle', async () => {
  givenNextSpin(['lemon', 'bell', 'plum'])
  const { sound } = renderApp()
  await readyToSpin()

  await userEvent.click(spinButton())

  await waitFor(() => expect(payline()).toHaveTextContent('Lemon, Bell, Plum'))
  expect(sound.heard).toEqual(['ticking', 'reel-stop', 'reel-stop', 'reel-stop', 'silence'])
})

test('3 × Lucky 7 at max bet plays the jackpot fanfare', async () => {
  givenBalance(1000)
  givenNextSpin(['lucky-7', 'lucky-7', 'lucky-7'])
  const { sound } = renderApp()
  await readyToSpin()
  await userEvent.click(screen.getByRole('button', { name: 'Max bet' }))

  await userEvent.click(spinButton())

  await waitFor(() => expect(payline()).toHaveTextContent('Lucky 7, Lucky 7, Lucky 7'))
  expect(sound.heard.at(-1)).toBe('jackpot')
})

test('with sound off a spin is silent', async () => {
  givenNextSpin(['bell', 'bell', 'bell'])
  const { sound } = renderApp()
  await readyToSpin()
  await userEvent.click(soundButton())

  await userEvent.click(spinButton())

  await waitFor(() => expect(win()).toHaveTextContent('3 × Bell'))
  expect(sound.heard).not.toContain('reel-stop')
  expect(sound.heard).not.toContain('win')
})

test('a spin that fails after a while stops the ticking without a reel stop', async () => {
  server.use(
    http.post(apiPaths.spins, async () => {
      await delay(50)
      return HttpResponse.error()
    }),
  )
  const { sound } = renderApp()
  await readyToSpin()

  await userEvent.click(spinButton())

  await screen.findByRole('alert')
  expect(sound.heard).toEqual(['ticking', 'silence'])
})
