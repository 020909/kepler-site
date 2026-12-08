import { SITE_URL } from '@/lib/site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function rss({ title, path, description, items }: { title: string; path: string; description: string; items: { title: string; link: string; date: Date; description: string }[] }) {
  const body = items
    .map((i) => `<item><title>${esc(i.title)}</title><link>${SITE_URL}${i.link}</link><guid>${SITE_URL}${i.link}</guid><pubDate>${i.date.toUTCString()}</pubDate><description>${esc(i.description)}</description></item>`)
    .join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(title)}</title><link>${SITE_URL}${path}</link><atom:link href="${SITE_URL}${path}/rss.xml" rel="self" type="application/rss+xml"/><description>${esc(description)}</description><language>en</language>${body}</channel></rss>`
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } })
}
