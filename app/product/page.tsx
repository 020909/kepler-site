import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon, BotIcon, GitBranchIcon, HardDriveIcon, ShieldCheckIcon, UsersIcon, WorkflowIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/site/primitives'
import { AppFrame } from '@/components/site/AppFrame'
import { MagicCard } from '@/components/ui/magic-card'
import { PushtReplay } from '@/components/product/PushtReplay'
import { ApplyButton } from '@/components/site/ApplyButton'
import { Models } from '@/components/home/Models'
import { BackgroundVideo } from '@/components/site/BackgroundVideo'
import { Close } from '@/components/home/Close'
import { FORMATS, RUNTIMES, RUNTIME_CAVEAT } from '@/content/facts'

export const metadata: Metadata = {
  title: 'Product',
  description: 'Kepler reads robot datasets as they are, tests two models on the same starts, replays the moment a run fails, and gates CI on a real difference. A desktop app for physical AI on macOS and Linux.',
  keywords: ['robot policy evaluation', 'VLA model evaluation', 'LeRobot dataset viewer', 'robot dataset quality', 'robot policy CI', 'physical AI tools'],
  alternates: { canonical: '/product' },
}

// Copy restates content/product.ts and content/facts.ts (kepler-app docs/kepler-for-robotics-teams.md).
// Screens are real captures from kepler-app docs/captures at HEAD.
const STATIONS = [
  {
    id: 'code',
    title: 'Your policy repo, opened as it is',
    body: 'The policy source, its config and the join between them. Beside the editor, every config key is traced to the file and defaults entry that set it.',
    src: '/media/app/code.webp',
    alt: 'Kepler Code: a Diffusion Policy training config open in the editor, the repository tree on the left, and Bindings on the right tracing each task key to the file that sets it.',
    facts: ['Config keys traced to the file that set them', 'Workbench, Change and Review views', 'Timeline, jobs and diagnostics in one bar'],
  },
  {
    id: 'data',
    title: 'Your dataset, worst first',
    body: 'Open a folder as it is. Kepler ranks every episode for idle time, frozen joints, jerky or shaky motion, dropped frames and clipped commands.',
    src: '/media/app/data.webp',
    alt: 'Kepler Data: 14 of 206 PushT episodes need a look, ranked worst quality first, each with the flag and the second it happens.',
    facts: [FORMATS.map((f) => f.name).join(', '), 'No conversion step', 'Leave flagged episodes out of a new version'],
  },
  {
    id: 'replay',
    title: 'The second it goes wrong',
    body: 'Two models, one start, replayed from the test’s own log. diffusion_pusht pushes the T almost home; vqbet_pusht never touches it. This is one start of 50: across all 50 they solved 30 and 26, no clear winner, and Kepler says so.',
    replay: true,
    src: '',
    alt: '',
    facts: ['Agent, block and contact at every step', 'Both models on the same seed', 'From a real model test on a free Kaggle T4'],
  },
  {
    id: 'agents',
    title: 'Four lanes, one question',
    body: 'The agent splits a question across a data curator, a simulation auditor, an evaluation judge and a patch architect, two at a time.',
    src: '/media/app/lanes.webp',
    alt: 'Kepler Home: four lanes answering "Compare the episode failures with the clean demonstrations".',
    facts: ['Each lane keeps its own record', 'Asks before it spends GPU time', 'MCP server for Claude Code and Cursor'],
  },
] as const

const TEAM = [
  { icon: GitBranchIcon, title: 'CI gate', body: 'kepler-gate fails a build only when a checkpoint is shown to be worse.' },
  { icon: WorkflowIcon, title: 'MCP server', body: 'Data quality, model tests, imports and reports for your coding agent.' },
  { icon: ShieldCheckIcon, title: 'Signed results', body: 'Verify a result offline with kepler-verify.' },
  { icon: UsersIcon, title: 'Team results', body: 'Share a finished test into a folder your team already syncs.' },
  { icon: BotIcon, title: 'Organisation policy', body: 'Which models, which providers, and who may arm hardware.' },
  { icon: HardDriveIcon, title: 'Local-first', body: 'Nothing leaves the machine unless you send it.' },
]

export default function ProductPage() {
  return (
    <>
      <section className="relative isolate flex min-h-[86svh] items-end overflow-hidden bg-void">
        <BackgroundVideo name="reel" className="-z-20" label="MuJoCo renders: a Franka Panda arm grasps a cube, a Crazyflie drone drifts, a humanoid raises an arm" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-void via-void/50 to-transparent" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-void/80 to-transparent" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-void/75 via-void/30 to-transparent" />
        <Container className="pb-16 pt-32 md:pb-24">
          <h1 className="display max-w-[14ch] text-[44px] text-ink sm:text-[64px] lg:text-[88px]">The workbench for physical AI</h1>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ApplyButton />
            <Button asChild variant="outline" size="lg"><Link href="/docs">Docs <ArrowRightIcon aria-hidden /></Link></Button>
          </div>
        </Container>
      </section>

      {STATIONS.map((s, i) => (
        <section key={s.id} id={s.id} className={i % 2 ? 'scroll-mt-20 bg-canvas py-24 md:py-36' : 'scroll-mt-20 bg-void py-24 md:py-36'}>
          <Container>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <h2 className="display text-[34px] text-ink md:text-[56px] lg:col-span-7">{s.title}</h2>
              <p className="max-w-[460px] text-[17px] leading-relaxed text-mute lg:col-span-5 lg:justify-self-end">{s.body}</p>
            </div>
            {'replay' in s ? <PushtReplay className="mt-12 md:mt-16" /> : <AppFrame src={s.src} alt={s.alt} className="mt-12 md:mt-16" priority={i === 0} />}
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {s.facts.map((f) => <li key={f} className="border-t border-hairline pt-4 text-[15px] text-body">{f}</li>)}
            </ul>
          </Container>
        </section>
      ))}

      <section className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-void">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media/stage/cf2.jpg" alt="" aria-hidden className="absolute inset-0 -z-20 size-full object-cover opacity-25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--color-void)_75%)]" />
        <Container>
          <h2 className="display max-w-[16ch] text-[34px] text-ink md:text-[56px]">Runs where you work</h2>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {RUNTIMES.map((r) => (
              <li key={r.name} className="border-t border-hairline-strong pt-4">
                <p className="text-[17px] font-medium text-ink">{r.name}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-mute">{r.detail}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 max-w-[720px] text-[14px] leading-relaxed text-mute">{RUNTIME_CAVEAT}</p>
        </Container>
      </section>

      <section id="teams" className="scroll-mt-20 bg-canvas py-24 md:py-36">
        <Container>
          <h2 className="display max-w-[16ch] text-[34px] text-ink md:text-[56px]">Fits how teams ship</h2>
          <div className="mt-14 grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col overflow-hidden rounded-[14px] border border-hairline-strong bg-void lg:col-span-7">
              <p className="border-b border-hairline px-5 py-3 font-mono text-[12px] text-mute">.github/workflows/eval.yml</p>
              <pre className="flex-1 overflow-x-auto p-6 font-mono text-[14px] leading-[1.8]"><code>
                <span className="text-[#ff7b72]">- name</span><span className="text-body">: </span><span className="text-[#a5d6ff]">Kepler gate</span>{'\n'}
                <span className="text-[#ff7b72]">  run</span><span className="text-body">: </span><span className="text-[#ff7b72]">|</span>{'\n'}
                <span className="text-[#a5d6ff]">    node --experimental-strip-types kepler/bin/kepler-gate.mjs \</span>{'\n'}
                <span className="text-[#a5d6ff]">      results/baseline results/candidate --non-inferior 3</span>
              </code></pre>
              <div className="grid grid-cols-3 border-t border-hairline text-[14px]">
                <p className="px-5 py-4"><span className="font-mono text-pass">0</span> <span className="text-mute">passed</span></p>
                <p className="border-l border-hairline px-5 py-4"><span className="font-mono text-fail">1</span> <span className="text-mute">worse</span></p>
                <p className="border-l border-hairline px-5 py-4"><span className="font-mono text-warn">3</span> <span className="text-mute">not comparable</span></p>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {TEAM.map(({ icon: Icon, title, body }) => (
                <li key={title}>
                  <MagicCard className="h-full rounded-[14px]" gradientSize={220} gradientColor="rgba(255,255,255,0.05)" gradientFrom="rgba(245,245,247,0.45)" gradientTo="rgba(59,130,246,0.3)">
                    <div className="p-5">
                      <span className="flex size-9 items-center justify-center rounded-[9px] border border-white/[0.08] bg-white/[0.03]"><Icon aria-hidden className="size-4 text-body" strokeWidth={1.6} /></span>
                      <p className="mt-4 text-[15px] font-medium text-ink">{title}</p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{body}</p>
                    </div>
                  </MagicCard>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <Models />
      <Close />
    </>
  )
}
