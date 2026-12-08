import Image from 'next/image'
import { STILLS, type Still } from '@/content/stills'
import { VerifyTerminal } from '@/components/home/VerifyTerminal'
import { Reveal } from '@/components/site/Reveal'
import { Container, SimBadge } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

type Row = { id: string; lead: string; rest: string; body: string; facts: string[]; still?: Still }

// Copy restates kepler-app/site/index.html and docs/kepler-for-robotics-teams.md.
const ROWS: Row[] = [
  {
    id: 'compare', lead: 'Test fairly.', rest: 'Same starts, or no result.',
    body: 'Both models get one seed list, one engine, one rig and one success check. If any of them differ, the run is refused by name.',
    facts: ['Paired 95% interval', 'Exact test', 'Verdict computed, never chosen'],
    still: STILLS.wall,
  },
  {
    id: 'episodes', lead: 'Catch the bad episodes.', rest: 'Worst first, to the second.',
    body: 'LeRobot, ROS 2, HDF5, RLDS and Zarr open where they are. Six checks rank every episode, and the moment it goes wrong is a point on a timeline.',
    facts: ['Idle, frozen, jerky, shaky', 'Dropped frames, clipped commands', 'New version without the flagged'],
    still: STILLS.visualise,
  },
  {
    id: 'prove', lead: 'Prove what changed.', rest: 'A result anyone can check.',
    body: 'A finished comparison is signed. It verifies offline, on a machine that has never had Kepler.',
    facts: ['Seven pins or no document', 'A digest for every file', 'kepler-verify, exit 0'],
  },
]

export function Capabilities() {
  return (
    <section className="bg-void py-20 md:py-32">
      <Container className="space-y-28 md:space-y-40">
        {ROWS.map((r, i) => (
          <div key={r.id} id={r.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16 [&>*]:min-w-0">
            <Reveal className={cn('lg:col-span-5', i % 2 === 1 && 'lg:order-2 lg:col-start-8')}>
              <h2 className="text-[34px] font-medium leading-[1.06] tracking-[-0.03em] md:text-[44px]">
                {r.lead} <span className="text-mute">{r.rest}</span>
              </h2>
              <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-body">{r.body}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {r.facts.map((f) => <li key={f} className="rounded-full border border-hairline-strong px-3.5 py-1.5 text-[13px] text-charcoal">{f}</li>)}
              </ul>
            </Reveal>
            <div className={cn('lg:col-span-7', i % 2 === 1 && 'lg:order-1 lg:col-start-1')}>
              {r.still ? (
                <Reveal media className="relative overflow-hidden rounded-[10px] border border-hairline-strong bg-surface">
                  <Image src={r.still.src} alt={r.still.alt} width={r.still.width} height={r.still.height} sizes="(min-width: 1024px) 700px, 100vw" className="h-auto w-full" />
                  <SimBadge className="absolute bottom-3 right-3" />
                </Reveal>
              ) : (
                <VerifyTerminal />
              )}
            </div>
          </div>
        ))}
      </Container>
    </section>
  )
}
