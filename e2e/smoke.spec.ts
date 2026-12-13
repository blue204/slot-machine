import { type Page, expect, test } from '@playwright/test'

const spin = (page: Page) => page.getByRole('button', { name: 'Spin' })
const balance = (page: Page) => page.getByRole('status', { name: 'Balance' })

const timeASpin = async (page: Page) => {
  await expect(spin(page)).toBeEnabled()
  const started = Date.now()
  await spin(page).click()
  await expect(spin(page)).toBeDisabled()
  await expect(spin(page)).toBeEnabled({ timeout: 5000 })
  return Date.now() - started
}

const runningAnimations = (page: Page) =>
  page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length)

test('the deployed build shows the balance served by the mock server', async ({ page }) => {
  await page.goto('./')

  await expect(balance(page)).toHaveText('1,000')
})

test('a full animated spin scrolls the reels and lands on the result', async ({ page }) => {
  await page.goto('./')
  await expect(spin(page)).toBeEnabled()

  await spin(page).click()

  await expect.poll(() => runningAnimations(page)).toBeGreaterThanOrEqual(3)
  await expect(spin(page)).toBeEnabled({ timeout: 5000 })
  expect(await runningAnimations(page)).toBe(0)
  await expect(balance(page)).not.toHaveText('1,000')
})

test('a spin lasts at least the minimum spin time, shorter with Turbo', async ({ page }) => {
  await page.goto('./')

  expect(await timeASpin(page)).toBeGreaterThanOrEqual(2300)

  await page.getByRole('button', { name: 'Turbo' }).click()
  const turbo = await timeASpin(page)
  expect(turbo).toBeGreaterThanOrEqual(750)
  expect(turbo).toBeLessThan(2000)
})

test('with reduced motion the reels do not scroll', async ({ page }) => {
  await page.addInitScript(() => {
    const watch = () => {
      if (
        document
          .getAnimations()
          .some(
            (animation) =>
              !(animation instanceof CSSAnimation || animation instanceof CSSTransition),
          )
      ) {
        document.documentElement.dataset['scrolled'] = 'true'
      }
      requestAnimationFrame(watch)
    }
    requestAnimationFrame(watch)
  })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('./')
  await expect(spin(page)).toBeEnabled()

  await spin(page).click()

  await expect(balance(page)).not.toHaveText('1,000')
  await expect(spin(page)).toBeEnabled()
  await expect(page.locator('html')).not.toHaveAttribute('data-scrolled')
})
