import { expect, test } from '@playwright/test'

test.use({ serviceWorkers: 'block' })

test('the mock server still serves the balance when service workers are blocked', async ({
  page,
}) => {
  await page.goto('./')

  await expect(page.getByRole('status', { name: 'Balance' })).toHaveText('1,000')
})
