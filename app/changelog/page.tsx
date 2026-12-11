import type { Metadata } from 'next'
import { Suspense } from 'react'
import { UpdatesStatus } from '@/components/site/UpdatesStatus'
import Link from 'next/link'
import changelog from '@/content/changelog.json'
import { Container, PageHeader, Section } from '@/components/site/primitives'
import { release } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'Changelog',
  description: 'Every Kepler release: what changed, the commit it was built from, and the date.',
  alternates: { canonical: '/changelog', types: { 'application/rss+xml': '/changelog/rss.xml' } },
}

export default function ChangelogPage() {
  return (
    <>
      <PageHeader title="Changelog" lede="What changed in each release, the commit it was built from, and the date.">
        <Suspense fallback={null}>
          <UpdatesStatus />
        </Suspense>
        <p className="mt-6 text-[14px] text-mute">
          <Link href="/changelog/rss.xml" className="underline decoration-hairline-strong underline-offset-4 hover:text-ink">RSS</Link>
        </p>
      </PageHeader>
      <Section className="pt-0 md:pt-0">
        <Container>
          <ol className="border-t border-hairline">
            {changelog.map((r) => (
              <li key={r.version} id={r.version} className="grid gap-6 border-b border-hairline py-10 md:grid-cols-12">
                <div className="md:col-span-3">
                  <h2 className="font-mono text-[18px] font-medium text-ink tabular">{r.version}</h2>
                  <p className="mt-2 font-mono text-[12px] text-mute tabular">{r.date}</p>
                  <p className="font-mono text-[12px] text-mute tabular">commit {r.commit}</p>
                  {r.version === release.version && (
                    <Link href="/download" className="mt-4 inline-block text-[14px] text-ink underline decoration-hairline-strong underline-offset-4">Download the beta</Link>
                  )}
                </div>
                <ul className="space-y-4 md:col-span-9">
                  {r.lines.map((l) => {
                    const [head, ...rest] = l.split(': ')
                    const hasHead = rest.length > 0 && head.length < 28
                    return (
                      <li key={l} className="max-w-[72ch] text-body">
                        {hasHead ? <><span className="text-ink">{head}.</span> {rest.join(': ').replace(/^./, (c) => c.toUpperCase())}</> : l}
                      </li>
                    )
                  })}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  )
}
