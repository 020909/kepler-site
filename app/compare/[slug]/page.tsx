import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/site/primitives'
import { DownloadButton } from '@/components/site/DownloadButton'
import { COMPARE } from '@/content/compare'
import { release } from '@/lib/releases'
import { SITE_URL } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return COMPARE.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const c = COMPARE.find((x) => x.slug === slug)
  if (!c) return {}
  return { title: c.seoTitle ?? c.title, description: c.description, keywords: c.keywords, alternates: { canonical: `/compare/${c.slug}` } }
}

export default async function ComparePage({ params }: Props) {
  const { slug } = await params
  const c = COMPARE.find((x) => x.slug === slug)
  if (!c) notFound()
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: `${SITE_URL}/compare/${c.slug}`,
    mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <section className="bg-void pb-16 pt-36 md:pt-44">
        <Container>
          <h1 className="display max-w-[16ch] text-[40px] text-ink md:text-[72px]">{c.title}</h1>
          <p className="mt-8 max-w-[640px] text-[19px] leading-relaxed text-body">{c.summary}</p>
        </Container>
      </section>
      <section className="bg-void pb-24 md:pb-32">
        <Container>
          <div className="overflow-x-auto rounded-[14px] border border-hairline-strong">
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-hairline-strong text-[13px] font-medium tracking-[0.06em] text-mute uppercase">
                  <th scope="col" className="w-[18%] px-6 py-4 font-medium" />
                  <th scope="col" className="px-6 py-4 font-medium">{c.name}</th>
                  <th scope="col" className="px-6 py-4 font-medium text-ink">Kepler</th>
                </tr>
              </thead>
              <tbody>
                {c.rows.map((r) => (
                  <tr key={r.topic} className="border-b border-hairline last:border-0 align-top">
                    <th scope="row" className="px-6 py-5 font-medium text-ink">{r.topic}</th>
                    <td className="px-6 py-5 leading-relaxed text-mute">{r.them}</td>
                    <td className="px-6 py-5 leading-relaxed text-body">{r.kepler}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <h2 className="display text-[30px] text-ink md:text-[44px] lg:col-span-5">Use both</h2>
            <p className="text-[18px] leading-relaxed text-body lg:col-span-7">{c.together}</p>
          </div>

          <dl className="mt-20 divide-y divide-hairline border-y border-hairline">
            {c.faq.map((f) => (
              <div key={f.q} className="grid gap-3 py-6 lg:grid-cols-12">
                <dt className="text-[17px] font-medium text-ink lg:col-span-5">{f.q}</dt>
                <dd className="text-[16px] leading-relaxed text-mute lg:col-span-7">{f.a}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 text-[13px] text-mute">
            What {c.name} ships is quoted from its own documentation, read 1 December 2026:{' '}
            {c.sources.map((s, i) => (
              <span key={s.href}>{i > 0 && ', '}<a href={s.href} className="underline decoration-hairline-strong underline-offset-4 hover:text-ink" rel="noopener">{s.label}</a></span>
            ))}.
          </p>

          <div className="mt-16 flex flex-wrap items-center gap-3">
            <DownloadButton assets={release.assets} />
            <Button asChild variant="outline" size="lg"><Link href="/compare">All comparisons <ArrowRightIcon aria-hidden /></Link></Button>
          </div>
        </Container>
      </section>
    </>
  )
}
