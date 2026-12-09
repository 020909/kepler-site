import { HomeDemo } from '@/components/demo/HomeDemo'
import { Container, SectionHead } from '@/components/site/primitives'

export function Demo() {
  return (
    <section className="bg-canvas py-24 md:py-36">
      <Container>
        <SectionHead label="Kepler for macOS and Linux" title="See it work" link={{ href: '/product', label: 'Explore the product' }} />
        <HomeDemo className="mt-14" />
      </Container>
    </section>
  )
}
