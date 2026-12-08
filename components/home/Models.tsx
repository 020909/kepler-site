import { CLOUD_PROVIDERS, LOCAL_MODELS } from '@/content/stack'
import { Container, SectionHead } from '@/components/site/primitives'
import { StackLogo } from '@/components/site/StackLogo'
import { HeroRobot } from '@/components/hero/HeroRobot'

// Settings › Models (kepler-app src/renderer/src/components/ModelRow.tsx, src/shared/coming-soon.ts).
export function Models() {
  return (
    <section className="bg-void py-24 md:py-36">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <SectionHead label="Models" title="Your models. Your keys." body="Run a model on this Mac with Ollama or LM Studio. Cloud providers use your own key, behind one privacy switch." />
          <HeroRobot fixed="g1" className="mt-6 h-[380px] w-full lg:mt-auto lg:h-[460px]" />
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[12px] border border-hairline-strong bg-[#0b0b0e]">
            <p className="border-b border-hairline px-6 py-4 text-[15px] font-medium text-ink">Settings › Models</p>
            <p className="px-6 pt-5 text-[13px] text-mute">On this Mac</p>
            {LOCAL_MODELS.map((m, i) => (
              <div key={m.name} className="flex items-center justify-between px-6 py-4">
                <StackLogo item={m} size={26} />
                <span className="rounded-full bg-pass/10 px-3 py-1 text-[13px] text-pass">{i === 0 ? 'Models ready' : 'Use'}</span>
              </div>
            ))}
            <div className="mt-2 border-t border-hairline px-6 pt-5">
              <p className="text-[13px] text-mute">Cloud providers · use your own key</p>
            </div>
            {CLOUD_PROVIDERS.map((m) => (
              <div key={m.name} className="flex items-center justify-between px-6 py-4 opacity-80">
                <StackLogo item={m} size={24} />
                <span className="rounded-full border border-hairline-strong px-3 py-1 text-[13px] text-mute">Coming soon</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
