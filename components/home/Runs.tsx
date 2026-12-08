import { RUNTIMES, RUNTIME_CAVEAT, TEAM_FIT } from '@/content/facts'
import { Container, Section, Statement } from '@/components/site/primitives'

export function Runs() {
  const fit = TEAM_FIT.filter((t) => t.name === 'MCP server' || t.name === 'CI gate')
  return (
    <Section tone="canvas" className="md:py-32">
      {/* Engineering-drawing column guides, visible on this section only. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 mx-auto hidden max-w-content grid-cols-4 px-10 lg:grid">
        {[0, 1, 2, 3].map((i) => <div key={i} className="border-l border-hairline last:border-r" />)}
      </div>
      <Container className="relative">
        <Statement lead="Runs where you already work." rest="Jobs go where you choose." className="max-w-3xl" />
        <ul className="mt-14 grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-4">
          {RUNTIMES.map((r) => (
            <li key={r.name} className="border-b border-hairline py-6 sm:pr-6 lg:border-b-0 lg:px-6 lg:first:pl-0">
              <h3 className="text-[17px]">{r.name}</h3>
              <p className="mt-2 text-[14px] text-body">{r.detail}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-[14px] text-mute">{RUNTIME_CAVEAT}</p>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[6px] border border-hairline bg-hairline md:grid-cols-2">
          {fit.map((t) => (
            <li key={t.name} className="bg-canvas p-6">
              <h3 className="font-mono text-[11px] tracking-[0.08em] text-mute uppercase">{t.name === 'CI gate' ? 'Your CI' : 'Your agent'}</h3>
              <p className="mt-3 text-[16px] text-ink">{t.detail}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
