import type { Metadata } from 'next'
import { Suspense } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'
import { DOCS, docHref, readDoc, renderDoc } from '@/lib/docs'
import { release } from '@/lib/releases'

type Props = { params: Promise<{ slug?: string[] }> }

export function generateStaticParams() {
  return DOCS.map((d) => ({ slug: d.slug ? [d.slug] : [] }))
}

function find(slug?: string[]) {
  const key = slug?.join('/') ?? ''
  return DOCS.find((d) => d.slug === key)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = find((await params).slug)
  if (!doc) return {}
  return { title: `${doc.title} · Docs`, description: `Kepler docs: ${doc.title}.`, alternates: { canonical: docHref(doc) } }
}

// The doc depends on URL params; the Suspense boundary gives client navigations an instant shell.
// Every slug is prerendered by generateStaticParams, so page loads get the full HTML.
export default function DocPage({ params }: Props) {
  return (
    <Suspense fallback={<article className="min-h-[60vh] min-w-0" aria-busy="true" />}>
      <Doc params={params} />
    </Suspense>
  )
}

async function Doc({ params }: Props) {
  const doc = find((await params).slug)
  if (!doc) notFound()
  const { html, headings } = renderDoc(readDoc(doc.file))
  const i = DOCS.indexOf(doc)
  const prev = DOCS[i - 1]
  const next = DOCS[i + 1]

  return (
    <>
      <article className="min-w-0 pb-24">
        <p className="font-mono text-[11px] tracking-[0.08em] text-ash uppercase">{doc.group}</p>
        <h1 className="mt-3 text-[34px] leading-[1.1] tracking-[-0.025em] md:text-[40px]">{doc.title}</h1>
        <div className="prose-doc mt-8" dangerouslySetInnerHTML={{ __html: html }} />
        <nav aria-label="Previous and next" className="mt-16 grid gap-3 border-t border-hairline pt-8 sm:grid-cols-2">
          {prev ? (
            <Link href={docHref(prev)} className="group rounded-[6px] border border-hairline-strong p-4 transition-colors duration-[140ms] hover:border-white/20">
              <span className="flex items-center gap-1.5 text-[12px] text-mute"><ArrowLeftIcon className="size-3" aria-hidden /> Previous</span>
              <span className="mt-1 block text-[15px] text-ink">{prev.title}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={docHref(next)} className="group rounded-[6px] border border-hairline-strong p-4 text-right transition-colors duration-[140ms] hover:border-white/20">
              <span className="flex items-center justify-end gap-1.5 text-[12px] text-mute">Next <ArrowRightIcon className="size-3" aria-hidden /></span>
              <span className="mt-1 block text-[15px] text-ink">{next.title}</span>
            </Link>
          )}
        </nav>
        <p className="mt-8 text-[13px] text-mute">These pages are the docs that ship with Kepler {release.version}, published as they are written.</p>
      </article>
      <aside className="hidden xl:block">
        <div className="sticky top-24">
          <h2 className="font-mono text-[11px] font-medium tracking-[0.08em] text-ash uppercase">On this page</h2>
          <ul className="mt-3 space-y-2 border-l border-hairline">
            {headings.map((h) => (
              <li key={h.id} className={h.depth === 3 ? 'pl-6' : 'pl-3'}>
                <a href={`#${h.id}`} className="block text-[13px] leading-snug text-mute transition-colors duration-[140ms] hover:text-ink">{h.text}</a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  )
}
