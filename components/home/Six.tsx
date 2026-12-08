import { Container, SectionHead } from '@/components/site/primitives'

// Each number is a fact from kepler-app: docs/kepler-for-robotics-teams.md, site/index.html, src/main/operation/roles.ts.
const TILES = [
  { n: '5', unit: 'formats', title: 'Read in place', body: 'LeRobot, ROS 2 MCAP, HDF5, RLDS and Zarr. Nothing converted first.' },
  { n: '6', unit: 'checks', title: 'Worst first', body: 'Idle, frozen joints, jerky and shaky motion, dropped frames, clipped commands.' },
  { n: '95%', unit: 'interval', title: 'Honest range', body: 'Clustered by task, so 10 tasks × 5 episodes are not 50 independent tries.' },
  { n: '7', unit: 'pins', title: 'Or no document', body: 'A signed result records its evidence and verifies offline.' },
  { n: '4', unit: 'lanes', title: 'Agents with rules', body: 'Curator, auditor, judge and architect. Two at a time.' },
  { n: '4', unit: 'places to run', title: 'Where you work', body: 'This Mac, your GPU box over SSH, Slurm, or a free Kaggle T4.' },
]

export function Six() {
  return (
    <section className="bg-canvas py-24 md:py-36">
      <Container>
        <SectionHead label="What it does" title="Six things, measured." />
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((t) => (
            <div key={t.title} className="flex min-h-[260px] flex-col rounded-[12px] border border-hairline-strong bg-[#0b0b0e] p-7">
              <p className="text-[15px] text-mute">{t.title}</p>
              <p className="mt-auto flex items-baseline gap-2"><span className="display text-[64px] text-ink tabular">{t.n}</span><span className="text-[17px] text-body">{t.unit}</span></p>
              <p className="mt-3 text-[15px] leading-relaxed text-mute">{t.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
