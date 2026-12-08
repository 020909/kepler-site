import { DOCS, docHref, headings, plainText, readDoc } from '@/lib/docs'

export function GET() {
  const index = DOCS.map((d) => {
    const md = readDoc(d.file)
    return { href: docHref(d), title: d.title, headings: headings(md).map((h) => ({ text: h.text, id: h.id })), text: plainText(md).slice(0, 6000) }
  })
  return Response.json(index)
}
