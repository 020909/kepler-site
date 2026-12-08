import { test, expect } from '@playwright/test'

test.use({ launchOptions: { args: ['--disable-webgl', '--disable-webgl2', '--disable-3d-apis'] } })

test('home still works without WebGL', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.getByRole('link', { name: /Download for Mac/ }).first()).toBeVisible()
  await expect(page.locator('img[src^="/media/robots/"]').first()).toBeAttached()
  expect(errors).toEqual([])
})
