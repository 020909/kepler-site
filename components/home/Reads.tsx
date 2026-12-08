import { READS } from '@/content/facts'
import { Marquee } from '@/components/ui/marquee'

export function Reads() {
  return (
    <section aria-label="Formats and tools Kepler reads" className="relative border-y border-hairline bg-void py-7">
      <Marquee pauseOnHover className="[--duration:42s] [--gap:3.5rem]">
        {READS.map((r) => <span key={r} className="text-[17px] tracking-[-0.01em] text-charcoal/80">{r}</span>)}
      </Marquee>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-void" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-void" />
    </section>
  )
}
