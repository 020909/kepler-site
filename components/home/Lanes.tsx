import { LANES } from '@/content/stack'
import { Container, SectionHead } from '@/components/site/primitives'

// kepler-app src/main/operation/roles.ts: LANES_MAX = 4, LANES_PARALLEL = 2; tools per lane enforced in code.
export function Lanes() {
  return (
    <section className="bg-canvas py-24 md:py-36">
      <Container>
        <SectionHead label="Agents" title="Four lanes. One question." body="Ask once. A coordinator splits the work across four lanes with separate jobs and one shared budget." link={{ href: '/product#agents', label: 'How the agent works' }} />
        <div className="mt-14 overflow-hidden rounded-[12px] border border-hairline-strong">
          <div className="grid grid-cols-1 border-b border-hairline md:grid-cols-[180px_1fr]">
            <p className="px-6 py-5 text-[13px] text-mute">Question</p>
            <p className="px-6 py-5 text-[17px] text-ink">Compare the episode failures with the clean demonstrations</p>
          </div>
          <div className="grid grid-cols-1 border-b border-hairline md:grid-cols-[180px_1fr]">
            <p className="px-6 py-5 text-[13px] text-mute">Lanes</p>
            <div className="grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-4">
              {LANES.map((l) => (
                <div key={l.name} className="bg-canvas p-6">
                  <p className="display text-[17px] text-ink">{l.name}</p>
                  <p className="mt-4 text-[14px] text-body">Reads {l.reads.charAt(0).toLowerCase() + l.reads.slice(1)}</p>
                  <p className="mt-2 text-[14px] text-mute">{l.rule}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[180px_1fr]">
            <p className="px-6 py-5 text-[13px] text-mute">Rules</p>
            <div className="flex flex-wrap gap-2 px-6 py-5">
              {['Two lanes at a time', 'One shared budget', 'Tools enforced in code', 'Any other tool is refused by name'].map((r) => (
                <span key={r} className="rounded-full border border-hairline-strong px-3.5 py-1.5 text-[14px] text-charcoal">{r}</span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
