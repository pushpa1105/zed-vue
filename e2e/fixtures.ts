import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'

export { expect, test } from '@playwright/test'

/** Sign in through the real UI (against the MSW mock API). */
export async function login(page: Page) {
  await page.goto('/login')
  await page.getByLabel('Password').fill('password123')
  await page.getByRole('button', { name: 'Sign in' }).click()
  await expect(page).toHaveURL(/\/dashboard$/)
}
