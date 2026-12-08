import { test, expect } from '@playwright/test'
import release from '../content/releases.json'

const ROUTES = ['/', '/apply', '/product', '/compare', '/compare/mujoco', '/compare/isaac-lab', '/compare/lerobot', '/compare/foxglove', '/download', '/changelog', '/docs', '/docs/your-eval', '/docs/ci-gate', '/docs/datasets', '/docs/claims', '/docs/adapters', '/docs/deployment-limits',
  '/research', '/research/the-measurement-problem', '/research/why-five-tools', '/pricing', '/company', '/careers', '/contact', '/privacy', '/terms', '/security', '/signin']

for (const route of ROUTES) {
  test(`${route} renders with no console errors and no horizontal overflow`, async ({ page }) => {
    const errors: string[] = []
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
    page.on('pageerror', (e) => errors.push(e.message))
    const res = await page.goto(route, { waitUntil: 'networkidle' })
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1').first()).toBeVisible()
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    expect(await page.locator('main img:not([alt])').count()).toBe(0)
    expect(errors).toEqual([])
  })
}

test('unknown pages return the branded 404', async ({ page }) => {
  const res = await page.goto('/no-such-page')
  expect(res?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'This page isn’t in the dataset.' })).toBeVisible()
})

const REDIRECTS: [string, string][] = [['/blog', '/research'], ['/blog/the-measurement-problem', '/research/the-measurement-problem'], ['/join', '/careers'], ['/updates', '/changelog'], ['/about', '/company'], ['/use-cases', '/product']]
for (const [from, to] of REDIRECTS) {
  test(`${from} answers 301 to ${to}`, async ({ request }) => {
    const res = await request.get(from, { maxRedirects: 0 })
    expect(res.status()).toBe(301)
    expect(new URL(res.headers()['location'], 'http://x').pathname).toBe(to)
  })
}

test('download links point at the published dmgs with the right size', async ({ request, page }) => {
  await page.goto('/download')
  for (const a of release.assets) {
    await expect(page.locator(`a[href="${a.url}"]`).first()).toBeVisible()
    await expect(page.getByText(a.sha256)).toBeVisible()
    const head = await request.head(a.url)
    expect(head.status()).toBe(200)
    expect(Number(head.headers()['content-length'])).toBe(a.bytes)
  }
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })
  test('home shows stills instead of video and the verdict without animation', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()) })
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Test physical AI fairly')
    await expect(page.locator('canvas')).toHaveCount(0)
    await expect(page.locator('video')).toHaveCount(0)
    await expect(page.locator('img[src="/media/video/thennow-poster.jpg"]')).toBeAttached()
    await expect(page.getByText('No clear difference yet').first()).toBeVisible()
    expect(errors).toEqual([])
  })

  test('the verdict and lanes are in the server HTML for readers without JavaScript', async ({ request }) => {
    const html = await (await request.get('/')).text()
    expect(html).toContain('No clear difference yet')
    expect(html).toContain('Four lanes')
  })
})


test.describe('Cohort 1 application', () => {
  test('an empty application shows what to fix and stores nothing', async ({ page }) => {
    await page.goto('/apply')
    await page.getByRole('button', { name: 'Request beta access' }).click()
    await expect(page.getByText('Tell us your name.')).toBeVisible()
    await expect(page.getByText('Pick the machine you will run it on.')).toBeVisible()
    await expect(page.getByText('Pick your main stack.')).toBeVisible()
    await expect(page.getByText('Tell us what you will test first.')).toBeVisible()
  })

  test('the API refuses bad input and quietly drops a filled honeypot', async ({ request }) => {
    const bad = await request.post('/api/forms', { data: { kind: 'apply', name: 'A', email: 'nope', machine: 'Windows', stack: 'LeRobot', first_test: 'x' } })
    expect(bad.status()).toBe(422)
    const fields = (await bad.json()).fields
    expect(fields.email).toBeTruthy()
    expect(fields.machine).toBeTruthy()
    const bot = await request.post('/api/forms', { data: { kind: 'apply', name: 'Bot', email: 'bot@example.com', machine: 'Mac, Intel', stack: 'LeRobot', first_test: 'x', company_website: 'http://spam.test' } })
    expect(bot.status()).toBe(200)
    expect((await bot.json()).emailed).toBe(false)
  })
})
