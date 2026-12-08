import { readFileSync } from 'node:fs'
import path from 'node:path'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import GithubSlugger from 'github-slugger'
import { createHighlighterCoreSync } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import langJson from '@shikijs/langs/json'
import langPython from '@shikijs/langs/python'
import langShell from '@shikijs/langs/shellscript'
import langTs from '@shikijs/langs/typescript'
import langYaml from '@shikijs/langs/yaml'
import githubDark from '@shikijs/themes/github-dark-default'
import type { Element, ElementContent, Root } from 'hast'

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

const shiki = createHighlighterCoreSync({
  themes: [githubDark],
  langs: [langJson, langPython, langShell, langTs, langYaml],
  engine: createJavaScriptRegexEngine(),
})
const LANGS = new Set(['json', 'python', 'sh', 'bash', 'shell', 'shellscript', 'ts', 'typescript', 'yaml', 'yml'])

function textOf(node: ElementContent): string {
  if (node.type === 'text') return node.value
  if (node.type === 'element') return node.children.map(textOf).join('')
  return ''
}

/** Colours fenced code with Shiki and wraps every block with a copy button (wired up by DocCodeCopy). */
function rehypeCode() {
  return (tree: Root) => {
    const walk = (parent: Root | Element) => {
      parent.children.forEach((child, i) => {
        if (child.type !== 'element') return
        if (child.tagName === 'pre') {
          const code = child.children.find((c): c is Element => c.type === 'element' && c.tagName === 'code')
          const cls = (code?.properties?.className as string[] | undefined) ?? []
          const lang = cls.find((c) => c.startsWith('language-'))?.slice(9)
          const source = code ? textOf(code).replace(/\n$/, '') : ''
          let pre: Element = child
          if (lang && LANGS.has(lang)) {
            const root = shiki.codeToHast(source, { lang: lang === 'sh' || lang === 'bash' || lang === 'shell' ? 'shellscript' : lang === 'yml' ? 'yaml' : lang, theme: 'github-dark-default' })
            pre = root.children[0] as Element
            pre.properties = { ...pre.properties, style: undefined }
          }
          parent.children[i] = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['code-block'] },
            children: [
              pre,
              { type: 'element', tagName: 'button', properties: { type: 'button', className: ['code-copy'], dataCopy: '', ariaLabel: 'Copy code' }, children: [{ type: 'text', value: 'Copy' }] },
            ],
          }
          return
        }
        walk(child)
      })
    }
    walk(tree)
  }
}

/** Em dashes read as filler on the site: a pair becomes parentheses, a single one a colon. Code is left alone. */
export function undash(markdown: string) {
  let fenced = false
  return markdown.split('\n').map((line) => {
    if (line.startsWith('```')) fenced = !fenced
    if (fenced || !line.includes(' — ')) return line
    const parts = line.split(' — ')
    if (parts.length === 3) return `${parts[0]} (${parts[1]}) ${parts[2]}`
    return parts.join(': ')
  }).join('\n')
}

export function renderDoc(markdown: string) {
  // The page prints the title itself; drop the first h1 from the body.
  const body = undash(rewriteLinks(markdown).replace(/^#\s+.+\n/, ''))
  const html = String(unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug).use(rehypeCode).use(rehypeStringify).processSync(body))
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

/** Shiki reads the clock while tokenising, so the rendered doc is cached at build time. */
export async function renderDocFile(file: string) {
  'use cache'
  return renderDoc(readDoc(file))
}
