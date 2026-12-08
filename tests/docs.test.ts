import { describe, it, expect } from 'vitest'
import { DOCS, docHref, readDoc, renderDoc, rewriteLinks } from '@/lib/docs'

const routes = new Set(DOCS.map(docHref))

describe('docs', () => {
  it('rewrites links between published docs to their routes', () => {
    expect(rewriteLinks('see [your-eval.md](your-eval.md)')).toBe('see [your-eval.md](/docs/your-eval)')
    expect(rewriteLinks('[gate](./ci-gate.md#usage)')).toBe('[gate](/docs/ci-gate#usage)')
    expect(rewriteLinks('[internal](../src/main/x.ts)')).toBe('internal')
    expect(rewriteLinks('[web](https://example.org)')).toBe('[web](https://example.org)')
  })

  it('renders every published doc with only resolvable internal links', async () => {
    for (const d of DOCS) {
      const { html, headings } = await renderDoc(await readDoc(d.file))
      expect(html.length).toBeGreaterThan(200)
      for (const h of headings) expect(html).toContain(`id="${h.id}"`)
      const hrefs = [...html.matchAll(/href="([^"]+)"/g)].map((m) => m[1])
      for (const href of hrefs) {
        if (/^(https?:|mailto:|#)/.test(href)) continue
        expect(routes.has(href.split('#')[0]), `${d.file}: ${href}`).toBe(true)
      }
    }
  })
})
