import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/site/primitives'
import { POSTS, formatDate } from '@/content/posts'

export const metadata: Metadata = {
  title: 'Research',
  description: 'Essays and field notes from Kyros Labs on measuring robot learning honestly.',
  alternates: { canonical: '/research', types: { 'application/rss+xml': '/research/rss.xml' } },
}

export default function ResearchIndex() {
  return (
    <>
      <PageHeader title="Research" lede="Essays and field notes on measuring robot learning honestly.">
        <p className="mt-6 text-[14px] text-mute">
          <Link href="/research/rss.xml" className="underline decoration-hairline-strong underline-offset-4 hover:text-ink">RSS</Link>
        </p>
      </PageHeader>
      <section className="sheet bg-sheet py-10 md:py-16">
        <ol className="mx-auto max-w-content px-6 md:px-12 xl:px-16">
          {POSTS.map((p) => (
            <li key={p.slug} className="border-t border-sheet-rule last:border-b">
              <Link href={`/research/${p.slug}`} className="group grid gap-3 py-8 md:grid-cols-12 md:gap-8">
                <p className="font-mono text-[11px] tracking-[0.08em] text-sheet-mute uppercase tabular md:col-span-3 md:pt-2">
                  <time dateTime={p.published}>{formatDate(p.published)}</time> · {p.category}
                </p>
                <div className="md:col-span-7">
                  <h2 className="text-[24px] leading-snug tracking-[-0.015em] text-sheet-ink underline-offset-4 group-hover:underline md:text-[28px]">{p.title}</h2>
                  <p className="mt-2 text-[15px] text-sheet-mute">{p.excerpt}</p>
                </div>
                <p className="font-mono text-[11px] tracking-[0.08em] text-sheet-mute uppercase tabular md:col-span-2 md:pt-2 md:text-right">{p.minutes} min read</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
