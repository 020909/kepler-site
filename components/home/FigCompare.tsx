import { STILLS } from '@/content/stills'
import { COMPARISON_FACTS } from '@/content/facts'
import { Container, Section, Shot, Statement } from '@/components/site/primitives'
import { Reveal } from '@/components/site/Reveal'
import { GridGuides } from '@/components/site/GridGuides'

export function FigCompare() {
  return (
    <Section id="compare" tone="canvas" className="md:py-32">
      <GridGuides />
      <Container className="relative">
        <Reveal className="grid gap-6 md:grid-cols-12">
          <Statement className="md:col-span-7" lead="Two checkpoints, the same starts." rest="One seed list, one engine, one rig, one predicate for both, fixed before the run." />
          <p className="text-body md:col-span-4 md:col-start-9 md:pt-2">
            If any of them differ, the comparison is refused by name rather than reported as a number. The verdict is computed from the interval, not chosen: when it crosses zero, Kepler prints <em className="not-italic text-ink">no clear difference yet</em> and names no winner.
          </p>
        </Reveal>

        <Shot still={STILLS.comparison} fig="Fig. 01" className="mt-14" badge="top-right" />

        <ul className="mt-10 grid border-t border-hairline sm:grid-cols-3">
          {COMPARISON_FACTS.map((f) => (
            <li key={f} className="border-b border-hairline py-4 pr-6 text-[14px] leading-relaxed text-charcoal sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0">
              {f}
            </li>
          ))}
        </ul>

        <Shot still={STILLS.wall} fig="Fig. 01b" className="mt-20" />
      </Container>
    </Section>
  )
}
