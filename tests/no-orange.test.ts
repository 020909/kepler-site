import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'

const ROOTS = ['app', 'components', 'lib', 'content', 'public']
const TEXT = /\.(tsx?|css|mjs|json|md|svg|xml|txt)$/
const BANNED = /f54e00|d04200|archivo/i

function walk(dir: string, out: string[] = []): string[] {
  let entries: string[] = []
  try { entries = readdirSync(dir) } catch { return out }
  for (const name of entries) {
    const p = path.join(dir, name)
    if (statSync(p).isDirectory()) walk(p, out)
    else if (TEXT.test(name)) out.push(p)
  }
  return out
}

describe('brand', () => {
  it('has no orange or Archivo left in shipped code and content', () => {
    const offenders = ROOTS.flatMap((r) => walk(r))
      .filter((f) => BANNED.test(readFileSync(f, 'utf8')) || /archivo/i.test(f))
    expect(offenders).toEqual([])
  })
})
