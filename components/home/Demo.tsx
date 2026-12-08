import { HomeDemo } from '@/components/demo/HomeDemo'
import { Container, SectionHead } from '@/components/site/primitives'

export function Demo() {
  return (
    <section className="bg-canvas py-24 md:py-36">
      <Container>
        <SectionHead label="Kepler for Mac" title="Describe it. Kepler runs it." body="One place to type. Run a task through nine named steps, or ask four agent lanes at once." />
        <HomeDemo className="mt-14" />
      </Container>
    </section>
  )
}
