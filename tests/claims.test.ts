import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'

// docs/kepler-for-robotics-teams.md:52 — training over SSH or Slurm is not built yet.
describe('product claims', () => {
  it('never says training runs over SSH or Slurm', () => {
    for (const f of ['app/pricing/page.tsx', 'content/facts.ts', 'content/product.ts', 'app/company/page.tsx']) {
      const s = readFileSync(f, 'utf8')
      expect(s, f).not.toMatch(/training run(s)? on your machine, your GPU box over SSH/i)
      expect(s, f).not.toMatch(/and training run[^.]*Slurm/i)
    }
  })
})
