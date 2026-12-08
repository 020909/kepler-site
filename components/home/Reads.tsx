import { READS } from '@/content/stack'
import { Marquee } from '@/components/ui/marquee'
import { StackLogo } from '@/components/site/StackLogo'

export function Reads() {
  return (
    <section aria-label="What Kepler reads" className="relative border-y border-hairline bg-void py-9">
      <Marquee pauseOnHover className="[--duration:48s] [--gap:4.5rem]">
        {READS.map((r) => <StackLogo key={r.name} item={r} size={30} />)}
      </Marquee>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-linear-to-r from-void" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-linear-to-l from-void" />
    </section>
  )
}
