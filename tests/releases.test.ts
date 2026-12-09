import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { formatMB, formatBytes, release } from '@/lib/releases'

const facts = JSON.parse(readFileSync('content/app-facts.json', 'utf8'))

describe('releases.json', () => {
  it('matches the dmgs recorded from the app build', () => {
    expect(release.version).toBe(facts.version)
    expect(release.commit).toBe(facts.commit)
    for (const a of facts.assets) {
      const r = release.assets.find((x) => x.arch === a.arch)!
      expect(r.bytes).toBe(a.bytes)
      expect(r.sha256).toBe(a.sha256)
      expect(r.file).toBe(a.file)
    }
  })

  it('records the Linux x64 builds beside the dmgs', () => {
    expect(release.assets.map((a) => a.arch).sort()).toEqual(['arm64', 'x64'])
    expect(release.linux.map((a) => a.kind).sort()).toEqual(['appimage', 'deb'])
    for (const a of facts.linux) {
      const r = release.linux.find((x) => x.kind === a.kind)!
      expect(r.bytes).toBe(a.bytes)
      expect(r.sha256).toMatch(/^[0-9a-f]{64}$/)
      expect(r.sha256).toBe(a.sha256)
      expect(r.file).toContain(release.version)
    }
  })

  it('pins every download to the version tag, never latest', () => {
    for (const a of [...release.assets, ...release.linux]) {
      expect(a.url).toBe(`https://github.com/${release.repo}/releases/download/${release.tag}/${a.file}`)
      expect(a.url).not.toContain('latest')
    }
    expect(release.tag).toBe(`v${release.version}`)
  })

  it('formats sizes the way the app release page does', () => {
    expect(formatMB(189290673)).toBe('189.3 MB')
    expect(formatMB(197665563)).toBe('197.7 MB')
    expect(formatBytes(189290673)).toBe('189,290,673 bytes')
  })
})
