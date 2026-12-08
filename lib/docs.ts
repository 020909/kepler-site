import { readFileSync } from 'node:fs'
import path from 'node:path'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import GithubSlugger from 'github-slugger'

import { DOCS, docHref, type DocMeta } from '@/lib/docs-meta'
export { DOCS, docHref, type DocMeta }

export type Heading = { depth: 2 | 3; text: string; id: string }

const byFile = new Map<string, DocMeta>(DOCS.map((d) => [d.file, d]))

/** Rewrites links between published docs to their routes; links to unpublished app files become plain text. */
export function rewriteLinks(markdown: string): string {
  return markdown.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (whole, text: string, href: string) => {
    if (/^(https?:|mailto:|#)/.test(href)) return whole
    const [file, hash] = href.split('#')
    const doc = byFile.get(path.basename(file))
    if (doc) return `[${text}](${docHref(doc)}${hash ? `#${hash}` : ''})`
    return text
  })
}

export function headings(markdown: string): Heading[] {
  const slugger = new GithubSlugger()
  const out: Heading[] = []
  let fenced = false
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) fenced = !fenced
    if (fenced) continue
    const m = /^(#{1,3})\s+(.+?)\s*#*$/.exec(line)
    if (!m) continue
    const text = m[2].replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '')
    const id = slugger.slug(text)
    if (m[1].length > 1) out.push({ depth: m[1].length as 2 | 3, text, id })
  }
  return out
}

// Synchronous on purpose: the docs are fixed at build time, so pages prerender into the static shell.
export function readDoc(file: string) {
  return readFileSync(path.join(process.cwd(), 'content', 'docs', path.basename(file)), 'utf8')
}

export function renderDoc(markdown: string) {
  // The page prints the title itself; drop the first h1 from the body.
  const body = rewriteLinks(markdown).replace(/^#\s+.+\n/, '')
  const html = String(unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug).use(rehypeStringify).processSync(body))
  return { html, headings: headings(body) }
}

export function plainText(markdown: string) {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[#*_>|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}
