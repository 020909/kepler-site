import { INTEGRATIONS } from '@/content/stack'
import { Container, SectionHead } from '@/components/site/primitives'
import { StackLogo } from '@/components/site/StackLogo'

export function Integrations() {
  return (
    <section className="bg-void py-24 md:py-36">
      <Container>
        <SectionHead label="Integrations" title="Works with your stack." link={{ href: '/compare', label: 'Kepler next to MuJoCo, Isaac Lab, LeRobot and Foxglove' }} />
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-hairline-strong bg-hairline md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {INTEGRATIONS.map((i) => (
            <div key={i.name} className="flex min-h-[150px] flex-col justify-between bg-void p-6">
              <StackLogo item={i} size={30} showName={false} />
              <div>
                <p className="text-[15px] text-ink">{i.name}</p>
                <p className="mt-1 text-[13px] text-mute">{i.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
