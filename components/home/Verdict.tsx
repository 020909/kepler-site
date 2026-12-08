import { Container, SectionHead } from '@/components/site/primitives'

// The shipped example (kepler-app site/stills/comparison-card.png): same 50 PushT starts on a Kaggle T4.
const ROWS = [
  { model: 'lerobot/diffusion_pusht', rate: 60, ci: '46%–72%' },
  { model: 'lerobot/vqbet_pusht', rate: 52, ci: '39%–65%' },
]

export function Verdict() {
  return (
    <section className="bg-void py-24 md:py-36">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHead label="Evaluate" title="A verdict, not a guess." body="Same starts for both. When the interval crosses zero, Kepler names no winner." link={{ href: '/product#evaluate', label: 'How Kepler compares models' }} />
        </div>
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-[12px] border border-hairline-strong bg-[#0b0b0e]">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-hairline px-6 py-5">
              <p className="display text-[26px] text-ink">No clear difference yet</p>
              <p className="text-[14px] text-mute">PushT · 50 starts · Kaggle T4</p>
            </div>
            <table className="w-full text-left text-[15px]">
              <thead>
                <tr className="text-[13px] text-mute">
                  <th className="px-6 py-3 font-normal">Model</th><th className="px-6 py-3 font-normal">Success</th><th className="hidden px-6 py-3 font-normal sm:table-cell">95% interval</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => (
                  <tr key={r.model} className="border-t border-hairline">
                    <td className="px-6 py-4 text-ink">{r.model}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3"><span className="w-10 text-ink tabular">{r.rate}%</span><span className="hidden h-1.5 w-32 overflow-hidden rounded-full bg-white/[0.07] sm:block"><span className="block h-full bg-ink" style={{ width: `${r.rate}%` }} /></span></div>
                    </td>
                    <td className="hidden px-6 py-4 text-body tabular sm:table-cell">{r.ci}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="grid grid-cols-2 border-t border-hairline sm:grid-cols-4">
              {[['Difference', '−8 points'], ['Paired 95%', '−27 to 11'], ['Exact test', 'p 0.54'], ['Setup', 'Unverified']].map(([k, v]) => (
                <div key={k} className="border-hairline px-6 py-4 [&:not(:last-child)]:border-r">
                  <p className="text-[13px] text-mute">{k}</p><p className="mt-1 text-[16px] text-ink tabular">{v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
