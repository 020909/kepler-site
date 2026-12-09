import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const APP = process.env.KEPLER_APP ?? path.join(os.homedir(), 'Desktop/kepler-app')
const hasApp = existsSync(path.join(APP, 'package.json'))

describe.skipIf(!hasApp)('sync from kepler-app', () => {
  const facts = JSON.parse(readFileSync('content/app-facts.json', 'utf8'))

  it('copies the published docs byte for byte', () => {
    for (const f of ['kepler-for-robotics-teams.md', 'your-eval.md', 'ci-gate.md', 'datasets.md', 'claims.md', 'adapters.md', 'deployment-limits.md']) {
      expect(readFileSync(`content/docs/${f}`, 'utf8')).toBe(readFileSync(path.join(APP, 'docs', f), 'utf8'))
    }
  })

  it('records the real dmg sizes and hashes', () => {
    expect(facts.version).toBe(JSON.parse(readFileSync(path.join(APP, 'package.json'), 'utf8')).version)
    expect(facts.minMacOS).toBe('13.0')
    for (const a of facts.assets) {
      const dmg = path.join(APP, 'dist', a.file)
      expect(a.bytes).toBe(statSync(dmg).size)
      expect(a.sha256).toBe(readFileSync(`${dmg}.sha256`, 'utf8').split(/\s+/)[0])
    }
    expect(facts.assets.map((a: { arch: string }) => a.arch).sort()).toEqual(['arm64', 'x64'])
  })

  it('takes a real PushT trace', () => {
    const t = JSON.parse(readFileSync('content/trace-pusht.json', 'utf8'))
    expect(t.seed).toBeGreaterThan(0)
    expect(t.agentX.length).toBeGreaterThan(50)
  })

  it('records the changelog lines for this version', () => {
    const c = JSON.parse(readFileSync('content/changelog.json', 'utf8'))
    expect(c[0].version).toBe(facts.version)
    expect(c[0].commit).toBe(facts.commit)
    // A point release can be short (0.9.0-beta.3 has two lines); every released version keeps its lines.
    for (const r of c) expect(r.lines.length).toBeGreaterThanOrEqual(1)
    expect(c.reduce((n: number, r: { lines: string[] }) => n + r.lines.length, 0)).toBeGreaterThanOrEqual(5)
    expect(c.map((r: { version: string }) => r.version)).toContain('0.9.0-beta.1')
  })
})
