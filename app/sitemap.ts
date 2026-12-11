import type { MetadataRoute } from 'next'
import { POSTS } from '@/content/posts'
import { COMPARE } from '@/content/compare'
import { DOCS, docHref } from '@/lib/docs-meta'
import { SITE_URL } from '@/lib/site'

// Fixed dates (the rebuild and each post's first publish), so the sitemap stays static.
const REBUILD = new Date('2026-12-07T12:00:00Z')

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/download', '/product', '/changelog', '/pricing', '/company', '/careers', '/contact', '/research', '/privacy', '/terms', '/security', '/compare']
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: REBUILD, priority: p === '' ? 1 : 0.7 })),
    ...DOCS.map((d) => ({ url: `${SITE_URL}${docHref(d)}`, lastModified: REBUILD, priority: 0.6 })),
    ...COMPARE.map((c) => ({ url: `${SITE_URL}/compare/${c.slug}`, lastModified: REBUILD, priority: 0.7 })),
    ...POSTS.map((p) => ({ url: `${SITE_URL}/research/${p.slug}`, lastModified: new Date(`${p.published}T12:00:00Z`), priority: 0.6 })),
  ]
}
