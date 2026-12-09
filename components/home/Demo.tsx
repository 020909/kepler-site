import { HomeDemo } from '@/components/demo/HomeDemo'
import { PushtReplay } from '@/components/product/PushtReplay'
import { Container, SectionHead } from '@/components/site/primitives'

export function Demo() {
  return (
    <section className="bg-canvas py-24 md:py-36">
      <Container>
        <SectionHead label="Kepler for macOS and Linux" title="See it work" link={{ href: '/product', label: 'Explore the product' }} />
        <HomeDemo className="mt-14" />
        <div className="mt-24 grid gap-6 lg:grid-cols-12 lg:items-end md:mt-32">
          <h3 className="display text-[30px] text-ink md:text-[44px] lg:col-span-7">Two models, one start</h3>
          <p className="max-w-[460px] text-[16px] leading-relaxed text-mute lg:col-span-5 lg:justify-self-end">A real model test, replayed from its own log. diffusion_pusht pushes the T almost home; vqbet_pusht never touches it.</p>
        </div>
        <PushtReplay className="mt-10" />
      </Container>
    </section>
  )
}
