import { READS } from '@/content/facts'
import { Container } from '@/components/site/primitives'

export function Reads() {
  return (
    <section aria-labelledby="reads-title" className="border-y border-hairline bg-canvas py-8">
      <Container className="flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
        <h2 id="reads-title" className="shrink-0 text-[13px] font-normal text-mute">Reads what you already record</h2>
        <ul className="flex flex-wrap items-center gap-y-2 font-mono text-[12px] tracking-[0.02em] text-charcoal">
          {READS.map((r, i) => (
            <li key={r} className="flex items-center">
              {i > 0 && <span aria-hidden className="mx-3 h-3 w-px bg-hairline-strong" />}
              {r}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
