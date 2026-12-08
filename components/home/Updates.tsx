import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import changelog from '@/content/changelog.json'
import { Container, SectionHead } from '@/components/site/primitives'

export function Updates() {
  const r = changelog[0]
  return (
    <section className="bg-canvas py-24 md:py-36">
      <Container>
        <div className="flex items-end justify-between gap-6">
          <SectionHead label="Changelog" title="Latest updates." />
          <Link href="/changelog" className="inline-flex shrink-0 items-center gap-1.5 text-[15px] text-body hover:text-ink">Full changelog <ArrowRightIcon className="size-4" /></Link>
        </div>
        <ul className="mt-12 border-t border-hairline">
          {r.lines.slice(0, 5).map((l) => (
            <li key={l} className="grid gap-2 border-b border-hairline py-5 text-[15px] md:grid-cols-[140px_140px_1fr]">
              <span className="text-mute">{r.date}</span>
              <span className="font-mono text-[14px] text-charcoal">{r.version}</span>
              <span className="text-body">{l.split(';')[0]}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
