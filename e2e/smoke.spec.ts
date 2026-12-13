import { expect, test } from '@playwright/test'

test('the deployed build shows the balance served by the mock server', async ({ page }) => {
  await page.goto('./')

  await expect(page.getByRole('status', { name: 'Balance' })).toHaveText('1,000')
})
