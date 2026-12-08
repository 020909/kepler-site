import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import changelog from '@/content/changelog.json'
import { POSTS, formatDate } from '@/content/posts'
import { Container, Section } from '@/components/site/primitives'

function StripHeader({ title, href, cta }: { title: string; href: string; cta: string }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <h2 className="text-[24px] tracking-[-0.015em] md:text-[28px]">{title}</h2>
      <Link href={href} className="group inline-flex shrink-0 items-center gap-1.5 text-[14px] text-mute transition-colors duration-[140ms] hover:text-ink">
        {cta} <ArrowRightIcon aria-hidden className="size-3.5 transition-transform duration-[140ms] group-hover:translate-x-0.5" />
      </Link>
    </div>
  )
}

export function ChangelogStrip() {
  const latest = changelog[0]
  return (
    <Section tone="void" className="md:py-24">
      <Container>
        <StripHeader title="Changelog" href="/changelog" cta="All releases" />
        <Link href="/changelog" className="group mt-8 grid gap-6 rounded-[6px] border border-hairline-strong p-6 transition-colors duration-[140ms] hover:border-white/20 md:grid-cols-12 md:p-8">
          <div className="md:col-span-3">
            <p className="font-mono text-[13px] text-ink tabular">{latest.version}</p>
            <p className="mt-1 font-mono text-[12px] text-mute tabular">{latest.date} · {latest.commit}</p>
          </div>
          <ul className="space-y-2 text-[14px] text-body md:col-span-9">
            {latest.lines.slice(0, 4).map((l) => <li key={l} className="line-clamp-2">{l}</li>)}
          </ul>
        </Link>
      </Container>
    </Section>
  )
}

export function ResearchStrip() {
  return (
    <Section tone="void" className="pt-0 md:pt-0">
      <Container>
        <StripHeader title="Research" href="/research" cta="All posts" />
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link href={`/research/${p.slug}`} className="group flex h-full flex-col rounded-[6px] border border-hairline-strong p-6 transition-colors duration-[140ms] hover:border-white/20">
                <p className="font-mono text-[11px] tracking-[0.06em] text-mute uppercase tabular">{p.category} · {formatDate(p.published)} · {p.minutes} min</p>
                <h3 className="mt-6 text-[20px] leading-snug tracking-[-0.01em]">{p.title}</h3>
                <p className="mt-3 line-clamp-3 text-[14px] text-body">{p.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
