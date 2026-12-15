import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ApplyButton } from '@/components/site/ApplyButton'
import { Container, Statement } from '@/components/site/primitives'
import { GridGuides } from '@/components/site/GridGuides'
import type { IndexRow } from '@/lib/check/precomputed'
import { cn } from '@/lib/utils'

const fmt = (n: number) => n.toLocaleString('en-US')

/** The most downloaded LeRobot datasets, run through the same checks, as one instrument table. */
export function CheckedTable({ rows, current }: { rows: readonly IndexRow[]; current?: string }) {
  if (rows.length === 0) return null
  const flaggedSets = rows.filter((r) => r.flagged > 0).length
  const dead = rows.filter((r) => r.counts['dead-sensor'] > 0).length
  return (
    <section className="border-t border-hairline bg-canvas py-20 md:py-28">
      <Container>
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
          <Statement
            lead="The most downloaded robot datasets, checked"
            rest={`${flaggedSets} of ${rows.length} have flagged episodes${dead > 0 ? `, and ${dead} ${dead === 1 ? 'has' : 'have'} a dead sensor` : ''}.`}
          />
          </div>
          <p className="max-w-[380px] text-[15px] leading-relaxed text-mute lg:col-span-4 lg:justify-self-end">
            Same code as the box above, on the joint and action columns. A flag is measured against the dataset&apos;s own numbers. Open a row to see each episode and why.
          </p>
        </div>
        <div className="mt-12">
          <div className="overflow-hidden rounded-[12px] border border-hairline-strong bg-[#0b0b0e]">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[13px] text-mute">
                  <th className="px-5 py-3.5 font-normal md:px-6">Dataset</th>
                  <th className="hidden px-4 py-3.5 text-right font-normal sm:table-cell">Episodes</th>
                  <th className="px-5 py-3.5 font-normal md:px-6">Flagged</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const share = r.episodes > 0 ? r.flagged / r.episodes : 0
                  const deadHere = r.counts['dead-sensor']
                  return (
                    <tr key={r.repo} className={cn('group relative border-t border-hairline transition-colors duration-[140ms] hover:bg-white/[0.025]', current === r.repo && 'bg-white/[0.04]')}>
                      <td className="max-w-0 px-5 py-3.5 md:px-6">
                        <Link href={`/check/${r.repo}`} className="block font-mono after:absolute after:inset-0" aria-current={current === r.repo ? 'page' : undefined}>
                          <span className="block truncate text-[13px] text-ink">{r.repo.split('/')[1]}</span>
                          <span className="mt-0.5 block truncate text-[11.5px] text-mute">{r.repo.split('/')[0]}</span>
                        </Link>
                      </td>
                      <td className="hidden px-4 py-3.5 text-right text-[14px] text-body tabular sm:table-cell">{fmt(r.episodes)}</td>
                      <td className="w-[38%] px-5 py-3.5 md:w-[46%] md:px-6">
                        <span className="flex items-center gap-3">
                          <span className="w-12 shrink-0 text-[14px] text-ink tabular">{Math.round(share * 100)}%</span>
                          <span className="hidden h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.07] sm:block">
                            <span className={cn('block h-full rounded-full', deadHere > 0 ? 'bg-fail' : share > 0 ? 'bg-warn' : 'bg-pass')} style={{ width: `${Math.max(share * 100, share > 0 ? 1.5 : 0)}%` }} />
                          </span>
                          {deadHere > 0 && <span className="shrink-0 text-[12px] text-fail tabular">{deadHere}<span className="hidden sm:inline"> dead</span></span>}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  )
}

/** Closing statement, with the site's column guides. */
export function CheckClose() {
  return (
    <section className="relative isolate overflow-hidden border-t border-hairline bg-void py-28 md:py-40">
      <GridGuides />
      <Container className="relative">
        <h2 className="display max-w-[14ch] text-[40px] text-ink md:text-[72px]">Train on the clean part</h2>
        <p className="mt-6 max-w-[540px] text-[18px] leading-relaxed text-body">
          The Kepler app runs these checks on private data and on ROS 2 bags, HDF5, RLDS and Zarr, shows each bad moment, and writes a clean copy without the episodes you reject.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ApplyButton />
          <Button asChild variant="outline" size="lg">
            <Link href="/research/a-dead-sensor-in-high-quality-folding">How we found a dead sensor <ArrowRightIcon aria-hidden /></Link>
          </Button>
        </div>
      </Container>
    </section>
  )
}
