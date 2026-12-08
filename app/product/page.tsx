import type { Metadata } from 'next'
import { Container, PageHeader, SectionHead } from '@/components/site/primitives'
import { ProductNav } from '@/components/site/ProductNav'
import { Verdict } from '@/components/home/Verdict'
import { Lanes } from '@/components/home/Lanes'
import { Models } from '@/components/home/Models'
import { PRODUCT, type Station } from '@/content/product'
import { release } from '@/lib/releases'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Product',
  description: 'Data, Evaluate, Train, Replay, Code, Agents and Teams: what each part of Kepler does.',
  alternates: { canonical: '/product' },
}

function StationBlock({ s, tone }: { s: Station; tone: 'canvas' | 'void' }) {
  return (
    <section id={s.id} className={cn('scroll-mt-32 py-24 md:py-32', tone === 'void' ? 'bg-void' : 'bg-canvas')}>
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead label={s.name} title={s.title} />
          <ul className="mt-10 space-y-4">
            {s.bullets.map((b) => <li key={b} className="border-t border-hairline pt-4 text-[16px] leading-relaxed text-body">{b}</li>)}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[12px] border border-hairline-strong bg-[#0b0b0e]">
            <p className="border-b border-hairline px-6 py-4 text-[15px] font-medium text-ink">{s.name}</p>
            <dl>
              {s.specs.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-hairline px-6 py-4 last:border-0 sm:grid-cols-[180px_1fr]">
                  <dt className="text-[14px] text-mute">{r.label}</dt>
                  <dd className="text-[15px] text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default function ProductPage() {
  const by = Object.fromEntries(PRODUCT.map((s) => [s.id, s]))
  return (
    <>
      <PageHeader title="The workbench for physical AI" lede="Reads the data you record, tests the models you serve, and tells you whether a change made the robot better." />
      <ProductNav stations={PRODUCT.map(({ id, name }) => ({ id, name }))} assets={release.assets} />
      <StationBlock s={by.data} tone="void" />
      <div><StationBlock s={by.evaluate} tone="canvas" /><Verdict /></div>
      <StationBlock s={by.train} tone="canvas" />
      <StationBlock s={by.replay} tone="void" />
      <StationBlock s={by.code} tone="canvas" />
      <div id="agents" className="scroll-mt-32"><Lanes /><Models /></div>
      <StationBlock s={by.teams} tone="canvas" />
    </>
  )
}
