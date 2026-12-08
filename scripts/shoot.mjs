#!/usr/bin/env node
// Screenshots for visual checks: node scripts/shoot.mjs <outDir> <base> <path...>
// Full-page captures at 1440x900 and 390x844 in system Chrome, after motion settles.
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import path from 'node:path'

const [outDir, base, ...paths] = process.argv.slice(2)
mkdirSync(outDir, { recursive: true })
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const errors = []
for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  for (const p of paths) {
    const page = await ctx.newPage()
    page.on('console', (m) => m.type() === 'error' && errors.push(`${p} [${name}] ${m.text()}`))
    page.on('pageerror', (e) => errors.push(`${p} [${name}] ${e.message}`))
    await page.goto(base + p, { waitUntil: 'networkidle' })
    await page.waitForTimeout(3200)
    const slug = p === '/' ? 'home' : p.replace(/^\//, '').replace(/\//g, '_')
    // Walk the page one viewport at a time, like a reader, so reveals and pinned sections run.
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    const step = Math.round(viewport.height * 0.9)
    let i = 0
    for (let y = 0; y < height && i < 24; y += step, i++) {
      await page.evaluate((top) => window.scrollTo(0, top), y)
      await page.waitForTimeout(i === 0 ? 300 : 1100)
      await page.screenshot({ path: path.join(outDir, `${slug}-${name}-${String(i).padStart(2, '0')}.png`) })
    }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 0) errors.push(`${p} [${name}] horizontal overflow ${overflow}px`)
    await page.close()
  }
  await ctx.close()
}
await browser.close()
console.log(errors.length ? errors.join('\n') : 'no console errors, no overflow')
