import type { Metadata } from 'next'
import { Container, PageHeader, Section, Shot, SpecTable } from '@/components/site/primitives'
import { ProductNav } from '@/components/site/ProductNav'
import { PRODUCT } from '@/content/product'
import { release } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'Product',
  description: 'Data, Evaluate, Train, Replay, Code, Agents and Teams: what each part of Kepler does, with the real screens.',
  alternates: { canonical: '/product' },
}

export default function ProductPage() {
  return (
    <>
      <PageHeader title="The workbench for physical AI." lede="Kepler reads the data you already record, tests the models you already serve, and tells you whether a change made the robot better: with an honest range, on the same episodes, and with a record anyone can check." />
      <ProductNav stations={PRODUCT.map(({ id, name }) => ({ id, name }))} assets={release.assets} />
      {PRODUCT.map((s, i) => (
        <Section key={s.id} id={s.id} tone={i % 2 ? 'void' : 'canvas'} className="scroll-mt-28">
          <Container>
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{s.name}</p>
                <h2 className="mt-3 text-[30px] leading-[1.12] tracking-[-0.02em] md:text-section">{s.title}</h2>
                <ul className="mt-8 space-y-4">
                  {s.bullets.map((b) => <li key={b} className="border-t border-hairline pt-4 text-[15px] text-body">{b}</li>)}
                </ul>
              </div>
              <div className="space-y-8 lg:col-span-8">
                {s.still && <Shot still={s.still} sizes="(min-width: 1024px) 760px, 100vw" />}
                <SpecTable caption={`${s.name} specifications`} rows={s.specs} />
              </div>
            </div>
          </Container>
        </Section>
      ))}
    </>
  )
}
