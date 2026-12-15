'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, LinkIcon, LoaderIcon, XIcon } from 'lucide-react'
import { track } from '@vercel/analytics'
import { Button } from '@/components/ui/button'
import { FlickeringGrid } from '@/components/ui/flickering-grid'
import { Container } from '@/components/site/primitives'
import { EpisodeStrip, ScanningStrip } from '@/components/check/EpisodeStrip'
import { CheckError, checkDataset, parseRepo } from '@/lib/check/hub'
import { PROBLEMS, PROBLEM_OF, datasetUrl, describe, episodeUrl, toReport, type Problem, type Report, type ReportEpisode } from '@/lib/check/report'
import { SITE_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

const EXAMPLES = ['lerobot/high_quality_folding', 'lerobot/svla_so101_pickplace', 'lerobot/pusht']

type State =
  | { kind: 'idle' }
  | { kind: 'running'; repo: string; done: number; total: number }
  | { kind: 'done'; report: Report }
  | { kind: 'error'; repo: string | null; message: string; tooLarge: boolean }

const fmt = (n: number) => n.toLocaleString('en-US')

function duration(seconds: number): string {
  if (seconds < 90) return `${Math.round(seconds)} seconds`
  if (seconds < 5400) return `${Math.round(seconds / 60)} minutes`
  return `${(seconds / 3600).toFixed(1)} hours`
}

export function Checker({ initialRepo, precomputed }: { initialRepo?: string; precomputed?: Report | null }) {
  const router = useRouter()
  const [input, setInput] = useState(initialRepo ?? '')
  const [state, setState] = useState<State>(precomputed ? { kind: 'done', report: precomputed } : { kind: 'idle' })
  const started = useRef<string | null>(null)

  const run = useCallback(async (repo: string) => {
    started.current = repo
    setState({ kind: 'running', repo, done: 0, total: 0 })
    try {
      const full = await checkDataset(repo, {
        onProgress: (done, total) => {
          if (started.current === repo) setState({ kind: 'running', repo, done, total })
        },
      })
      if (started.current !== repo) return
      const report = toReport(full, 'live')
      setState({ kind: 'done', report })
      track('dataset_check', { repo, episodes: report.checkedEpisodes, flagged: report.flagged.length })
    } catch (error) {
      if (started.current !== repo) return
      const e = error instanceof CheckError ? error : new CheckError('Something went wrong reading this dataset. Try again in a minute.', 'network')
      setState({ kind: 'error', repo, message: e.message, tooLarge: e.kind === 'too-large' })
      track('dataset_check_failed', { repo, kind: e.kind })
    }
  }, [])

  useEffect(() => {
    if (initialRepo && !precomputed && started.current === null) void run(initialRepo)
  }, [initialRepo, precomputed, run])

  const submit = (value: string) => {
    const repo = parseRepo(value)
    if (!repo) {
      setState({ kind: 'error', repo: null, message: 'That is not a Hugging Face dataset. Paste a link like huggingface.co/datasets/lerobot/pusht, or just lerobot/pusht.', tooLarge: false })
      return
    }
    setInput(repo)
    if (repo === initialRepo && precomputed) setState({ kind: 'done', report: precomputed })
    router.push(`/check/${repo}`)
  }

  const busy = state.kind === 'running'
  const focused = Boolean(initialRepo)

  return (
    <>
      <section className={cn('relative isolate overflow-hidden bg-void', focused ? 'pb-14 pt-32 md:pb-16 md:pt-40' : 'flex min-h-[86svh] flex-col justify-end pb-16 pt-36 md:pb-24')}>
        <FlickeringGrid
          aria-hidden
          className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_80%_at_85%_30%,black,transparent_75%)]"
          color="rgb(245, 245, 247)"
          squareSize={3}
          gridGap={7}
          flickerChance={0.08}
          maxOpacity={0.22}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-void to-transparent" />
        <Container>
          <h1 className={cn('display max-w-[13ch] text-ink', focused ? 'text-[36px] md:text-[56px]' : 'text-[44px] sm:text-[64px] lg:text-[88px]')}>Is your robot data broken</h1>
          <p className="mt-6 max-w-[560px] text-[18px] leading-relaxed text-body">
            Paste any public LeRobot dataset. Kepler reads every episode for dead sensors, aborted takes, dropped frames and clipped commands, in your browser, in seconds.
          </p>
          <form
            className="mt-10 max-w-[720px]"
            onSubmit={(e) => {
              e.preventDefault()
              submit(input)
            }}
          >
            <label htmlFor="dataset" className="sr-only">Hugging Face dataset link or name</label>
            <div className="group flex h-14 items-center rounded-full border border-hairline-strong bg-void/80 pl-5 pr-1.5 backdrop-blur-sm transition-colors duration-[140ms] ease-snap focus-within:border-white/30 hover:border-white/20">
              <span aria-hidden className="hidden shrink-0 font-mono text-[14px] text-ash sm:inline">huggingface.co/datasets/</span>
              <input
                id="dataset"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="lerobot/pusht"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                className="h-full min-w-0 flex-1 bg-transparent font-mono text-[14px] text-ink caret-ink outline-none placeholder:text-stone focus-visible:outline-none"
              />
              <Button type="submit" disabled={busy} className="ml-2 h-11 px-5">
                {busy ? <LoaderIcon className="animate-spin" aria-hidden /> : null}
                {busy ? 'Checking' : 'Check'}
                {!busy && <ArrowRightIcon aria-hidden className="transition-transform duration-200 group-focus-within:translate-x-0.5" />}
              </Button>
            </div>
          </form>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-mute">
            <span>Try</span>
            {EXAMPLES.map((repo) => (
              <button key={repo} type="button" onClick={() => submit(repo)} className="font-mono text-[12.5px] text-body underline decoration-white/20 underline-offset-4 transition-colors duration-[140ms] hover:text-ink hover:decoration-white/60">
                {repo}
              </button>
            ))}
          </div>
          <p className="mt-8 text-[13px] text-mute">Free. Nothing to install. Only joint and action columns are read, and nothing leaves your browser.</p>
        </Container>
      </section>

      <div aria-live="polite">
        {state.kind === 'running' && <Progress repo={state.repo} done={state.done} total={state.total} />}
        {state.kind === 'error' && <Failure message={state.message} tooLarge={state.tooLarge} repo={state.repo} />}
        {state.kind === 'done' && <ReportView report={state.report} />}
      </div>
    </>
  )
}

/** The instrument frame every state sits in, after the home page's verdict card. */
function Panel({ head, meta, children, className }: { head: React.ReactNode; meta?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('overflow-hidden rounded-[12px] border border-hairline-strong bg-[#0b0b0e]', className)}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-hairline px-5 py-4 md:px-8">
        <div className="min-w-0">{head}</div>
        {meta && <p className="text-[13px] text-mute">{meta}</p>}
      </div>
      {children}
    </div>
  )
}

function Progress({ repo, done, total }: { repo: string; done: number; total: number }) {
  return (
    <section className="bg-canvas py-14 md:py-20">
      <Container>
        <Panel head={<span className="font-mono text-[14px] text-ink">{repo}</span>} meta={total > 0 ? `Reading file ${Math.min(done + 1, total)} of ${total}` : 'Finding the files'}>
          <div className="px-5 pb-6 pt-10 md:px-8 md:pt-14">
            <p className="display text-[26px] text-ink md:text-[34px]">Reading episodes</p>
            <div className="mt-8">
              <ScanningStrip done={done} total={total} />
            </div>
            <p className="mt-4 text-[13px] text-mute">Straight from Hugging Face, in this tab. Most datasets take a few seconds.</p>
          </div>
        </Panel>
      </Container>
    </section>
  )
}

function Failure({ message, tooLarge, repo }: { message: string; tooLarge: boolean; repo: string | null }) {
  return (
    <section className="bg-canvas py-14 md:py-20">
      <Container>
        <Panel head={<span className="font-mono text-[14px] text-ink">{repo ?? 'Not a dataset'}</span>} meta={tooLarge ? 'Too large to read in a browser' : 'Could not check'}>
          <div className="px-5 py-8 md:px-8 md:py-10">
            <p className="max-w-[640px] text-[18px] leading-snug text-ink">{message}</p>
            {tooLarge && (
              <>
                <p className="mt-3 max-w-[640px] text-[15px] leading-relaxed text-body">
                  Kepler checks datasets of any size on your own machine and writes a clean copy without the bad episodes. Or ask us, and we will publish this dataset&apos;s report here.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button asChild><Link href="/download">Download the beta <ArrowRightIcon aria-hidden /></Link></Button>
                  <Button asChild variant="outline"><Link href="/contact">Ask us to check it</Link></Button>
                </div>
              </>
            )}
          </div>
        </Panel>
      </Container>
    </section>
  )
}

function shareText(report: Report): string {
  const dead = report.counts['dead-sensor']
  const flagged = report.flagged.length
  if (flagged === 0) return `Checked ${report.repo} with Kepler: ${fmt(report.checkedEpisodes)} episodes, nothing flagged.`
  return `Checked ${report.repo} with Kepler: ${fmt(flagged)} of ${fmt(report.checkedEpisodes)} episodes flagged${dead > 0 ? `, ${dead} with a dead sensor` : ''}.`
}

const has = (e: ReportEpisode, p: Problem) => e.flags.some((f) => PROBLEM_OF[f.code] === p)

function ReportView({ report }: { report: Report }) {
  const [filter, setFilter] = useState<Problem | null>(null)
  const [all, setAll] = useState(false)
  const [copied, setCopied] = useState(false)
  const flagged = report.flagged.length
  const url = `${SITE_URL}/check/${report.repo}`
  // The clearest example: the longest stretch a sensor reads nothing (a whole episode for 'frozen').
  const dead = report.flagged
    .flatMap((e) => e.flags.filter((f) => PROBLEM_OF[f.code] === 'dead-sensor').map((f) => ({ e, f, s: f.code === 'frozen' ? e.seconds : (f.seconds ?? 0) })))
    .sort((a, b) => b.s - a.s)[0]
  const problems = PROBLEMS.filter((p) => p.id !== 'camera')
  // Dead sensors first (they poison training silently), then by score.
  const ordered = [...report.flagged].sort((a, b) => Number(has(b, 'dead-sensor')) - Number(has(a, 'dead-sensor')) || a.score - b.score)
  const shown = filter ? ordered.filter((e) => has(e, filter)) : ordered
  const rows = all ? shown : shown.slice(0, 10)
  const checked =
    report.source === 'live'
      ? `Checked in your browser in ${(report.ms / 1000).toFixed(1)} s`
      : `Checked ${new Date(report.checkedAt).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}`

  return (
    <section className="bg-canvas py-14 md:py-20">
      <Container>
        <Panel
          head={
            <a href={datasetUrl(report.repo)} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1.5 font-mono text-[14px] text-ink">
              <span className="truncate">{report.repo}</span>
              <ArrowUpRightIcon className="size-3.5 text-mute transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
            </a>
          }
          meta={checked}
        >
          <div className="px-5 pb-8 pt-10 md:px-8 md:pt-14">
            <h2 className="text-[30px] leading-[1.12] tracking-[-0.02em] md:text-[44px]">
              <span className="display text-ink">{flagged === 0 ? 'Nothing flagged' : `${fmt(flagged)} of ${fmt(report.checkedEpisodes)} episodes flagged`}</span>
              <span className="mt-3 block text-[17px] leading-relaxed tracking-normal text-mute md:text-[19px]">
                {duration(report.checkedSeconds)} of {report.robot && !/^(unknown|none|null)$/i.test(report.robot) ? `${report.robot} ` : 'robot '}data at {report.fps} fps, LeRobot {report.version}.
                {report.sampled && ` An even sample of ${fmt(report.checkedEpisodes)} of its ${fmt(report.totalEpisodes)} episodes.`}
                {!report.sampled && report.checkedEpisodes < report.totalEpisodes && ` ${fmt(report.totalEpisodes - report.checkedEpisodes)} episodes could not be read.`}
              </span>
            </h2>
            <div className="mt-12">
              <EpisodeStrip report={report} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-t border-hairline bg-hairline md:grid-cols-3 lg:grid-cols-6">
            {problems.map((p) => {
              const n = report.counts[p.id]
              const on = filter === p.id
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={n === 0}
                  aria-pressed={on}
                  onClick={() => {
                    setFilter(on ? null : p.id)
                    setAll(false)
                  }}
                  title={p.plain}
                  className={cn('group bg-[#0b0b0e] px-5 py-5 text-left transition-colors duration-[140ms] ease-snap md:px-6', n > 0 && 'hover:bg-[#111115]', on && 'bg-[#16161b] hover:bg-[#16161b]')}
                >
                  <span className="flex items-center gap-2 text-[13px] text-mute">
                    <span aria-hidden className={cn('size-1.5 rounded-full', n === 0 ? 'bg-stone' : p.id === 'dead-sensor' ? 'bg-fail' : 'bg-warn')} />
                    {p.title}
                  </span>
                  <span className={cn('mt-2 block text-[28px] leading-none tracking-[-0.02em] tabular', n === 0 ? 'text-stone' : 'text-ink')}>{fmt(n)}</span>
                </button>
              )
            })}
          </div>

          {dead && (
            <div className="grid gap-4 border-t border-hairline px-5 py-7 md:grid-cols-12 md:px-8">
              <p className="label-mono pt-1.5 text-fail md:col-span-3">Dead sensor</p>
              <div className="md:col-span-9">
                <p className="text-[18px] leading-snug text-ink md:text-[20px]">
                  Episode {dead.e.episode}: {describe(report, dead.f, dead.e.seconds)}.
                </p>
                <p className="mt-2 max-w-[620px] text-[15px] leading-relaxed text-body">
                  Nothing crashes when this happens. Training finishes, and the policy learns from joint positions that never happened.
                  {report.counts['dead-sensor'] > 1 && ` ${report.counts['dead-sensor']} episodes here have one.`}
                </p>
                <a href={episodeUrl(report.repo, dead.e.episode)} target="_blank" rel="noreferrer" className="group mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">
                  Watch episode {dead.e.episode} in the LeRobot visualizer
                  <ArrowUpRightIcon className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline px-5 py-4 md:px-8">
            <p className="text-[13px] text-mute">Every flag is measured against this dataset&apos;s own numbers.</p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={async () => {
                  await navigator.clipboard.writeText(url)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1600)
                }}
              >
                {copied ? <CheckIcon aria-hidden /> : <LinkIcon aria-hidden />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy link'}</span>
              </Button>
              <Button asChild variant="outline" size="sm">
                <a href={`https://x.com/intent/post?text=${encodeURIComponent(shareText(report))}&url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer">
                  <XLogo /> Post
                </a>
              </Button>
            </div>
          </div>
        </Panel>

        {flagged > 0 && (
          <div className="mt-16 md:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="text-[24px] leading-tight tracking-[-0.015em] text-ink md:text-[28px]">
                {filter ? PROBLEMS.find((p) => p.id === filter)!.title : 'Flagged episodes'}
                <span className="text-mute"> {filter ? fmt(shown.length) : 'dead sensors first'}</span>
              </h3>
              {filter && (
                <Button variant="ghost" size="sm" onClick={() => setFilter(null)}>
                  <XIcon aria-hidden /> Show every flag
                </Button>
              )}
            </div>
            <table className="mt-6 w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-hairline-strong text-[13px] text-mute">
                  <th className="w-[110px] py-3 pr-4 font-normal sm:w-[140px]">Episode</th>
                  <th className="hidden w-[150px] py-3 pr-4 font-normal sm:table-cell">Score</th>
                  <th className="py-3 font-normal">What Kepler found</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((e) => (
                  <EpisodeRow key={e.episode} report={report} episode={e} />
                ))}
              </tbody>
            </table>
            {!all && shown.length > rows.length && (
              <Button variant="outline" className="mt-6" onClick={() => setAll(true)}>
                Show all {fmt(shown.length)}
              </Button>
            )}
          </div>
        )}
      </Container>
    </section>
  )
}

function EpisodeRow({ report, episode }: { report: Report; episode: ReportEpisode }) {
  const tone = episode.score < 60 ? 'bg-fail' : episode.score < 80 ? 'bg-warn' : 'bg-mute'
  return (
    <tr className="group border-b border-hairline align-top transition-colors duration-[140ms] hover:bg-white/[0.02]">
      <td className="py-4 pr-4">
        <a href={episodeUrl(report.repo, episode.episode)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-mono text-[14px] text-ink tabular">
          {episode.episode}
          <ArrowUpRightIcon className="size-3.5 text-stone transition-colors duration-[140ms] group-hover:text-ink" aria-hidden />
        </a>
        <span className="mt-1 block text-[12px] text-mute tabular sm:hidden">{episode.score}/100</span>
      </td>
      <td className="hidden py-4 pr-4 sm:table-cell">
        <span className="flex items-center gap-3 pt-1">
          <span className="w-7 text-[14px] text-ink tabular">{episode.score}</span>
          <span className="h-1 w-20 overflow-hidden rounded-full bg-white/[0.07]">
            <span className={cn('block h-full', tone)} style={{ width: `${episode.score}%` }} />
          </span>
        </span>
      </td>
      <td className="py-4">
        <ul className="space-y-1">
          {episode.flags.map((f, i) => (
            <li key={i} className="text-[14px] leading-relaxed text-body" title={f.sentence}>
              {describe(report, f, episode.seconds)}
              {f.at !== undefined && f.at > 0 && <span className="text-mute tabular"> · at {f.at} s</span>}
            </li>
          ))}
        </ul>
      </td>
    </tr>
  )
}

function XLogo() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 fill-current">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}
