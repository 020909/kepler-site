'use client'

import { useMemo, useState } from 'react'
import { PROBLEM_OF, describe, episodeUrl, type Report, type ReportEpisode } from '@/lib/check/report'
import { cn } from '@/lib/utils'

/** At most this many bars; past it, each bar holds a run of neighbouring episodes. */
const MAX_BARS = 200

type Bin = { from: number; to: number; flagged: ReportEpisode[]; dead: boolean }

const isDead = (e: ReportEpisode) => e.flags.some((f) => PROBLEM_OF[f.code] === 'dead-sensor')

/**
 * Every checked episode as one bar of a readout, in recording order: clean episodes sit low,
 * flagged ones stand full height in warn, a dead sensor in fail. Hovering reads a bar out
 * below; clicking opens its worst episode in the LeRobot visualizer.
 */
export function EpisodeStrip({ report }: { report: Report }) {
  const total = Math.max(report.totalEpisodes, 1)
  const count = Math.min(report.checkedEpisodes, MAX_BARS)
  const bins = useMemo<Bin[]>(() => {
    const out: Bin[] = Array.from({ length: count }, (_, i) => ({
      from: Math.floor((i * total) / count),
      to: Math.max(Math.floor(((i + 1) * total) / count) - 1, Math.floor((i * total) / count)),
      flagged: [],
      dead: false,
    }))
    for (const e of report.flagged) {
      const bin = out[Math.min(count - 1, Math.floor((e.episode / total) * count))]
      if (!bin) continue
      bin.flagged.push(e)
      if (isDead(e)) bin.dead = true
    }
    for (const bin of out) bin.flagged.sort((a, b) => a.score - b.score)
    return out
  }, [report, count, total])
  const [hover, setHover] = useState<number | null>(null)
  const active = hover === null ? null : bins[hover]

  return (
    <div>
      <div
        className="strip-bars flex h-24 items-end gap-px md:h-28"
        role="img"
        aria-label={`${report.checkedEpisodes} episodes in recording order, ${report.flagged.length} flagged`}
        onMouseLeave={() => setHover(null)}
      >
        {bins.map((bin, i) => {
          const worst = bin.flagged[0]
          const tone = bin.dead ? 'bg-fail' : worst ? 'bg-warn' : 'bg-white/[0.14]'
          const bar = (
            <span
              className={cn('block w-full rounded-[1px] transition-opacity duration-[140ms]', tone, worst ? 'h-full' : 'h-[22%]', hover !== null && hover !== i && 'opacity-35')}
            />
          )
          return worst ? (
            <a
              key={i}
              href={episodeUrl(report.repo, worst.episode)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Episode ${worst.episode}: ${describe(report, worst.flags[0]!, worst.seconds)}`}
              className="strip-bar flex h-full min-w-0 flex-1 items-end"
              style={{ animationDelay: `${Math.round((i / count) * 600)}ms` }}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
            >
              {bar}
            </a>
          ) : (
            <span key={i} className="strip-bar flex h-full min-w-0 flex-1 items-end" style={{ animationDelay: `${Math.round((i / count) * 600)}ms` }} onMouseEnter={() => setHover(i)}>
              {bar}
            </span>
          )
        })}
      </div>
      <div className="mt-3 flex items-baseline justify-between gap-6 font-mono text-[11px] tracking-[0.06em] text-ash uppercase tabular">
        <span>Episode 0</span>
        <span className="min-w-0 flex-1 truncate text-center normal-case tracking-normal text-body" aria-live="polite">
          {active === null || active === undefined ? (
            <span className="hidden text-mute sm:inline">Hover a bar to read it</span>
          ) : active.flagged.length === 0 ? (
            <>{range(active)} · clean</>
          ) : (
            <>
              {range(active)} · <span className={active.dead ? 'text-fail' : 'text-warn'}>Episode {active.flagged[0]!.episode}</span>{' '}
              {describe(report, active.flagged[0]!.flags[0]!, active.flagged[0]!.seconds)}
              {active.flagged.length > 1 && <span className="text-mute"> · +{active.flagged.length - 1} more here</span>}
            </>
          )}
        </span>
        <span>Episode {Math.max(report.totalEpisodes - 1, 0).toLocaleString('en-US')}</span>
      </div>
    </div>
  )
}

function range(bin: Bin): string {
  return bin.from === bin.to ? `Episode ${bin.from}` : `Episodes ${bin.from}–${bin.to}`
}

/** The same strip while a check runs: bars light up as files come in. */
export function ScanningStrip({ done, total }: { done: number; total: number }) {
  const bars = 120
  const lit = total > 0 ? Math.round((done / total) * bars) : 0
  return (
    <div className="flex h-24 items-end gap-px md:h-28" aria-hidden>
      {Array.from({ length: bars }, (_, i) => (
        <span key={i} className={cn('block min-w-0 flex-1 rounded-[1px] transition-[height,background-color] duration-500 ease-out-expo', i < lit ? 'h-[22%] bg-white/[0.32]' : 'scan-idle h-[8%] bg-white/[0.07]')} style={{ animationDelay: `${(i % 24) * 45}ms` }} />
      ))}
    </div>
  )
}
