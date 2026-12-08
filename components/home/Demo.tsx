import { HomeDemo } from '@/components/demo/HomeDemo'
import { Container, Statement } from '@/components/site/primitives'

export function Demo() {
  return (
    <section className="relative bg-canvas py-24 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(50%_60%_at_50%_0%,rgba(255,255,255,0.06),transparent)]" />
      <Container className="relative">
        <Statement as="h2" lead="Ask for a fair test." rest="Get a verdict you can defend." className="mx-auto max-w-2xl text-center" />
        <HomeDemo className="mx-auto mt-14 max-w-[1080px]" />
      </Container>
    </section>
  )
}
