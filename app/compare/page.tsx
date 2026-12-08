import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Container } from '@/components/site/primitives'
import { COMPARE } from '@/content/compare'

export const metadata: Metadata = {
  title: 'Compare',
  description: 'How Kepler fits with MuJoCo, Isaac Lab, LeRobot and Foxglove: what each tool ships and what Kepler adds for physical AI evaluation.',
  keywords: ['MuJoCo alternative', 'Isaac Lab alternative', 'LeRobot evaluation', 'Foxglove alternative', 'physical AI evaluation', 'robot policy evaluation'],
  alternates: { canonical: '/compare' },
}

export default function CompareIndex() {
  return (
    <section className="bg-void pb-28 pt-36 md:pt-44">
      <Container>
        <h1 className="display max-w-[16ch] text-[40px] text-ink md:text-[72px]">Kepler and your stack</h1>
        <ul className="mt-16 divide-y divide-hairline border-y border-hairline">
          {COMPARE.map((c) => (
            <li key={c.slug}>
              <Link href={`/compare/${c.slug}`} className="group grid gap-3 py-8 lg:grid-cols-12 lg:items-center">
                <span className="display text-[26px] text-ink md:text-[34px] lg:col-span-4">{c.title}</span>
                <span className="text-[16px] leading-relaxed text-mute lg:col-span-7">{c.summary}</span>
                <ArrowRightIcon aria-hidden className="size-5 text-mute transition-transform duration-200 group-hover:translate-x-1 group-hover:text-ink lg:col-span-1 lg:justify-self-end" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
