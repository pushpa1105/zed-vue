import { expect, login, test } from './fixtures'

test.describe('public pages', () => {
  test('home renders and has a title', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page).toHaveTitle(/Home · /)
  })

  test('unknown routes show the 404 page', async ({ page }) => {
    await page.goto('/does-not-exist')
    await expect(page.getByText('404')).toBeVisible()
  })
})

test.describe('auth', () => {
  test('protected pages redirect to login and back', async ({ page }) => {
    await page.goto('/todos')
    await expect(page).toHaveURL(/\/login\?redirect=/)

    await page.getByLabel('Password').fill('password123')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page).toHaveURL(/\/todos$/)
  })

  test('wrong password shows an error', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel('Password').fill('not-the-password')
    await page.getByRole('button', { name: 'Sign in' }).click()
    await expect(page.getByRole('alert')).toContainText('Invalid email or password')
  })
})

test.describe('todos', () => {
  test.beforeEach(async ({ page }) => login(page))

  test('create, complete and delete a todo', async ({ page }) => {
    await page.goto('/todos')
    await page.getByPlaceholder('What needs to be done?').fill('Ship the starter')
    await page.getByRole('button', { name: 'Create' }).click()

    const item = page.getByRole('listitem').filter({ hasText: 'Ship the starter' })
    await expect(item).toBeVisible()

    await item.getByRole('checkbox').check()
    await expect(item.getByRole('checkbox')).toBeChecked()

    await item.getByRole('button', { name: 'Delete' }).click()
    await expect(item).toHaveCount(0)
  })
})

test.describe('preferences', () => {
  test('dark mode persists across reloads', async ({ page }) => {
    await page.goto('/settings')
    await page.getByText('Dark', { exact: true }).click()
    await expect(page.locator('html')).toHaveClass(/dark/)
    await page.reload()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })

  test('switching to Arabic sets RTL direction', async ({ page }) => {
    await page.goto('/settings')
    await page.getByText('العربية').click()
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar')
  })
})
