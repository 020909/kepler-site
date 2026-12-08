'use client'

import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeftIcon, ArrowRightIcon, ArrowUpIcon, ChevronDownIcon, ChevronRightIcon, CircleIcon, Code2Icon, DatabaseIcon,
  FolderIcon, GaugeIcon, HandIcon, HomeIcon, LogInIcon, PanelLeftIcon, PlusIcon, RadioIcon, SearchIcon, SettingsIcon,
  SquareIcon, BoxIcon, CheckIcon, LoaderIcon, ChartLineIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// A replay of Kepler's own UI (kepler-app HEAD: src/renderer/src/components/Rail.tsx, stations/loop/LoopStation.tsx,
// components/OperationPane.tsx). Strings are the app's. No numbers are invented: the Run demo ends on the
// step list and a clock that counts this replay, not a measured result.

const RUN_TASK = 'Pick up the red cup and put it in the drawer'
const RUN_STEPS = ['parse', 'reachability', 'scene', 'demonstrate', 'design', 'train', 'evaluate', 'failures', 'claim']
const ASK_TASK = 'Compare the episode failures with the clean demonstrations'
const LANES = ['Data curator', 'Simulation auditor', 'Evaluation judge', 'Patch architect']

type Mode = 'run' | 'ask'
type Phase = 'idle' | 'typing' | 'sent' | 'working' | 'done'

export function HomeDemo({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [mode, setMode] = useState<Mode>('run')
  const [phase, setPhase] = useState<Phase>('idle')
  const [typed, setTyped] = useState(0)
  const [tick, setTick] = useState(0) // steps done (run) or lane events (ask)
  const [clock, setClock] = useState(0)
  const [auto, setAuto] = useState(true)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1440))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  // One replay per mode; then the other mode, while auto-play is on.
  useEffect(() => {
    if (!visible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase('done'); setTyped(999); setTick(99); setClock(7)
      return
    }
    const text = mode === 'run' ? RUN_TASK : ASK_TASK
    const ts: number[] = []
    const at = (ms: number, fn: () => void) => ts.push(window.setTimeout(fn, ms))
    setPhase('idle'); setTyped(0); setTick(0); setClock(0)
    at(700, () => setPhase('typing'))
    for (let i = 1; i <= text.length; i++) at(700 + i * 34, () => setTyped(i))
    const t0 = 700 + text.length * 34 + 300
    at(t0, () => setPhase('sent'))
    at(t0 + 700, () => setPhase('working'))
    const events = mode === 'run' ? RUN_STEPS.length : 8 // 4 lanes × (running, answered)
    const gap = mode === 'run' ? 620 : 700
    for (let i = 1; i <= events; i++) at(t0 + 700 + i * gap, () => setTick(i))
    for (let s = 1; s <= Math.ceil((events * gap) / 1000) + 1; s++) at(t0 + 700 + s * 1000, () => setClock(s))
    const end = t0 + 700 + events * gap + 400
    at(end, () => setPhase('done'))
    at(end + 4200, () => { if (auto) setMode((m) => (m === 'run' ? 'ask' : 'run')) })
    return () => ts.forEach(clearTimeout)
  }, [mode, visible, auto])

  const text = mode === 'run' ? RUN_TASK : ASK_TASK
  const thread = phase === 'sent' || phase === 'working' || phase === 'done'
  const zoom = phase === 'typing'

  return (
    <div className={className}>
      <div role="tablist" aria-label="Demo" className="mb-5 flex gap-2">
        {(['run', 'ask'] as const).map((m) => (
          <button key={m} role="tab" aria-selected={mode === m} onClick={() => { setAuto(false); setMode(m) }}
            className={cn('h-9 rounded-full px-4 text-[14px] transition-colors duration-[140ms]', mode === m ? 'bg-ink text-canvas' : 'border border-hairline-strong text-body hover:text-ink')}>
            {m === 'run' ? 'Run a task' : 'Ask four lanes'}
          </button>
        ))}
      </div>
      <div ref={frame} role="img" aria-label={mode === 'run' ? `Kepler running the task "${RUN_TASK}" through its nine steps` : `Kepler sending "${ASK_TASK}" to four agent lanes`}
        className="relative aspect-[1440/900] w-full overflow-hidden rounded-[12px] border border-hairline-strong bg-[#070709]">
        <div aria-hidden className="absolute left-0 top-0 origin-top-left" style={{ width: 1440, height: 900, transform: `scale(${scale})` }}>
          <div className="absolute inset-0 transition-transform duration-[900ms] [transition-timing-function:cubic-bezier(0.77,0,0.175,1)]"
            style={{ transformOrigin: thread ? '836px 830px' : '836px 330px', transform: zoom ? 'scale(1.32)' : 'scale(1)' }}>
            <Rail />
            <div className="absolute inset-y-2 left-[232px] right-2 overflow-hidden rounded-[10px] border border-white/[0.05] bg-[#0b0b0e]">
              <TopBar />
              {!thread ? (
                <HomeView mode={mode} text={text} typed={typed} typing={phase === 'typing' || phase === 'idle'} />
              ) : (
                <ThreadView mode={mode} text={text} tick={tick} clock={clock} done={phase === 'done'} />
              )}
            </div>
          </div>
        </div>
        <span className="absolute bottom-4 right-4 rounded-full border border-hairline-strong bg-void/80 px-3 py-1 font-mono text-[10.5px] tracking-[0.06em] text-charcoal uppercase">Simulation only</span>
      </div>
    </div>
  )
}

function Mark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('inline-block bg-ink', className)}
      style={{ maskImage: 'url(/kyros-logo.png)', WebkitMaskImage: 'url(/kyros-logo.png)', maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskPosition: 'center' }} />
  )
}

function Rail() {
  const work = [[DatabaseIcon, 'Data'], [ChartLineIcon, 'Train'], [GaugeIcon, 'Evaluate'], [Code2Icon, 'Code']] as const
  return (
    <aside className="absolute inset-y-0 left-0 w-[232px] px-2 py-3 text-[14px] text-body">
      <div className="flex items-center gap-2 px-2.5 py-1.5">
        <Mark className="size-[22px]" /><span className="text-[16px] font-medium text-ink">Kepler</span>
        <span className="ml-auto flex items-center gap-3 text-stone"><ArrowLeftIcon className="size-4" /><ArrowRightIcon className="size-4" /><PanelLeftIcon className="size-4" /></span>
      </div>
      <div className="mx-1 mt-3 flex h-9 items-center gap-2 rounded-lg border border-white/[0.09] px-3 text-ink"><PlusIcon className="size-4" /> New task</div>
      <div className="mx-1 mt-3 flex h-8 items-center gap-2.5 rounded-md bg-white/[0.07] px-2.5 text-ink"><HomeIcon className="size-4" /> Home</div>
      <p className="mt-5 px-3.5 text-[13px] text-mute">Workbench</p>
      {work.map(([I, n]) => <div key={n} className="mx-1 mt-1 flex h-8 items-center gap-2.5 px-2.5"><I className="size-4 text-mute" /> {n}</div>)}
      <div className="mx-1 mt-4 flex h-8 items-center justify-between px-2.5 text-mute">More <ChevronRightIcon className="size-4" /></div>
      <div className="absolute inset-x-2 bottom-3">
        <div className="rounded-lg border border-white/[0.07] p-3 text-[13px]">
          <div className="flex justify-between text-ink"><span>Getting started</span><span className="text-mute">0 of 4</span></div>
          {['See a real model test', 'Open a folder', 'Run a first task', 'Open a dataset'].map((g) => (
            <div key={g} className="mt-2 flex items-center gap-2 text-body"><CircleIcon className="size-3.5 text-stone" /> {g}</div>
          ))}
        </div>
        <div className="mt-3 flex h-8 items-center gap-2.5 px-2.5"><LogInIcon className="size-4 text-mute" /> Sign in</div>
        <div className="flex h-8 items-center gap-2.5 px-2.5"><SettingsIcon className="size-4 text-mute" /> Settings</div>
      </div>
    </aside>
  )
}

function TopBar() {
  return (
    <div className="flex h-11 items-center justify-between px-5 text-[13.5px]">
      <span className="text-mute">no project <span className="text-ink">/ Home</span></span>
      <span className="flex h-7 w-[280px] items-center gap-2 rounded-md border border-white/[0.08] px-3 text-mute"><SearchIcon className="size-3.5" /> Commands <span className="ml-auto font-mono text-[11px]">⌘K</span></span>
    </div>
  )
}

function Composer({ mode, text, typed, typing, compact }: { mode: Mode; text: string; typed: number; typing: boolean; compact?: boolean }) {
  return (
    <div className={cn('rounded-[21px] border border-white/[0.09] bg-black/30 p-1.5', compact ? 'w-[760px]' : 'w-[760px]')}>
      <div className="flex items-center gap-1.5 px-3 py-1.5 text-[13.5px] text-mute"><FolderIcon className="size-3.5" /> No project <ChevronDownIcon className="size-3" /></div>
      <div className="rounded-[20px] bg-[#1b1b20] px-4 pb-3 pt-3.5">
        <p className="min-h-6 text-[16px] leading-6">
          {typed === 0 ? <span className="text-mute">{mode === 'run' ? 'Describe a task for the robot' : 'Ask about your runs, takes and code, or / for a skill'}</span> : <span className="text-ink">{text.slice(0, typed)}</span>}
          {typing && <span className="ml-px inline-block h-[18px] w-px translate-y-[3px] animate-pulse bg-ink" />}
        </p>
        <div className="mt-3 flex items-center gap-2.5 text-[14px]">
          <PlusIcon className="size-4 text-mute" />
          <span className="flex rounded-full bg-white/[0.04] p-0.5">
            <span className={cn('rounded-full px-3 py-1', mode === 'run' ? 'bg-white/[0.09] text-ink' : 'text-mute')}>Run</span>
            <span className={cn('rounded-full px-3 py-1', mode === 'ask' ? 'bg-white/[0.09] text-ink' : 'text-mute')}>Ask</span>
          </span>
          {mode === 'run' ? (
            <>
              <span className="rounded-full bg-white/[0.07] px-3 py-1 text-ink">kinematic <span className="text-mute">~6s</span></span>
              <span className="text-mute">physics</span>
            </>
          ) : (
            <>
              <span className="flex items-center gap-1 text-mute">qwen2.5-coder <ChevronDownIcon className="size-3" /></span>
              <span className="rounded-full bg-white/[0.07] px-3 py-1 text-ink">4 lanes</span>
            </>
          )}
          <span className={cn('ml-auto flex size-8 items-center justify-center rounded-full', typed > 0 ? 'bg-ink text-canvas' : 'bg-white/20 text-canvas')}><ArrowUpIcon className="size-4" /></span>
        </div>
      </div>
    </div>
  )
}

function HomeView({ mode, text, typed, typing }: { mode: Mode; text: string; typed: number; typing: boolean }) {
  const cards = mode === 'run'
    ? [[GaugeIcon, 'Test a model', 'real runs: Diffusion Policy on PushT, pi0 on openpi'], [RadioIcon, 'Open a ROS 2 recording', 'eight arm takes with a camera, ranked worst first'], [HandIcon, 'Grasp', 'pick up the wide cup'], [BoxIcon, 'Pick and place', 'pick up the red cup and put it in the drawer']]
    : [[SearchIcon, 'Explain a failure', 'why did the last run fail?'], [SearchIcon, 'Find outliers', 'which episodes look unlike the rest?']]
  return (
    <div className="flex flex-col items-center pt-16">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(50%_100%_at_50%_0%,rgba(70,100,150,0.16),transparent)]" />
      <Mark className="size-[72px] opacity-25" />
      <p className="mt-6 text-[28px] font-semibold tracking-[-0.01em] text-ink">What should the robot learn?</p>
      <div className="mt-8"><Composer mode={mode} text={text} typed={typed} typing={typing} /></div>
      <div className="mt-4 flex w-[760px] gap-2 text-[14px] text-body">
        <span className="flex h-8 items-center gap-2 rounded-full border border-white/[0.09] px-3.5"><FolderIcon className="size-4" /> Open folder</span>
        <span className="flex h-8 items-center gap-2 rounded-full border border-white/[0.09] px-3.5"><DatabaseIcon className="size-4" /> Open dataset</span>
      </div>
      <p className="mt-10 w-[760px] text-[15px] font-medium text-ink">Start from an example</p>
      <div className="mt-3 grid w-[760px] grid-cols-2 gap-3">
        {cards.map(([I, t, d]) => {
          const Icon = I as typeof GaugeIcon
          return (
            <div key={t as string} className="rounded-[12px] border border-white/[0.08] p-4">
              <span className="flex size-8 items-center justify-center rounded-md bg-white/[0.06]"><Icon className="size-4 text-body" /></span>
              <p className="mt-4 text-[15px] font-medium text-ink">{t as string}</p>
              <p className="mt-1 text-[13.5px] text-mute">{d as string}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function ThreadView({ mode, text, tick, clock, done }: { mode: Mode; text: string; tick: number; clock: number; done: boolean }) {
  return (
    <div className="absolute inset-x-0 bottom-0 top-11 flex flex-col items-center">
      <div className="flex w-[760px] flex-1 flex-col gap-5 pt-10">
        <p className="self-end rounded-2xl bg-white/[0.07] px-4 py-2.5 text-[15px] text-ink">{text}</p>
        {mode === 'run' ? <RunReply tick={tick} clock={clock} done={done} /> : <AskReply tick={tick} clock={clock} done={done} />}
      </div>
      <div className="pb-4"><Composer mode={mode} text="" typed={0} typing={false} compact /></div>
    </div>
  )
}

function RunReply({ tick, clock, done }: { tick: number; clock: number; done: boolean }) {
  return (
    <div>
      <p className="text-[14px] font-medium text-ink">Kepler</p>
      <div className="mt-3 grid grid-cols-[1fr_260px] gap-5">
        <div className="rounded-[12px] border border-white/[0.08] p-4">
          <p className="flex items-center gap-2 text-[14px] text-ink">
            {done ? <CheckIcon className="size-4 text-pass" /> : <LoaderIcon className="size-4 animate-spin text-mute" />}
            {done ? `Worked for ${clock}s` : 'Working'} <span className="text-mute">· {Math.min(tick, 9)}/9 steps</span>
          </p>
          <ul className="mt-3 grid grid-cols-3 gap-x-4 gap-y-2 text-[13.5px]">
            {RUN_STEPS.map((s, i) => {
              const state = i < tick ? 'done' : i === tick ? 'running' : 'waiting'
              return (
                <li key={s} className="flex items-center gap-2">
                  {state === 'done' ? <CheckIcon className="size-3.5 text-pass" /> : state === 'running' ? <LoaderIcon className="size-3.5 animate-spin text-ink" /> : <CircleIcon className="size-3.5 text-stone" />}
                  <span className={state === 'waiting' ? 'text-mute' : 'text-ink'}>{s}</span>
                  <span className="ml-auto text-[12px] text-mute">{state}</span>
                </li>
              )
            })}
          </ul>
        </div>
        <SceneSketch progress={tick / 9} />
      </div>
    </div>
  )
}

/** Top-down sketch of the scene, like the app's SceneSketch: table, red cup, drawer, the gripper's path. */
function SceneSketch({ progress }: { progress: number }) {
  const p = Math.min(1, progress)
  const x = 70 + p * 120
  const y = 150 - Math.sin(p * Math.PI) * 60
  return (
    <svg viewBox="0 0 260 200" className="rounded-[12px] border border-white/[0.08]">
      <rect x="20" y="30" width="220" height="150" rx="6" fill="none" stroke="rgba(255,255,255,0.18)" />
      <rect x="170" y="60" width="56" height="44" rx="3" fill="none" stroke="rgba(255,255,255,0.4)" strokeDasharray="3 3" />
      <text x="198" y="122" textAnchor="middle" fontSize="10" fill="#87888F">drawer</text>
      <circle cx={p < 0.66 ? 70 : x} cy={p < 0.66 ? 150 : y} r="9" fill="#FF6161" opacity="0.9" />
      <path d="M70 150 Q130 70 198 82" fill="none" stroke="rgba(255,255,255,0.25)" strokeDasharray="2 4" />
      <circle cx={x} cy={y} r="5" fill="none" stroke="#F5F5F7" />
      <text x="20" y="20" fontSize="10" fill="#87888F">scene · top</text>
    </svg>
  )
}

function AskReply({ tick, clock, done }: { tick: number; clock: number; done: boolean }) {
  // Two lanes at a time (LANES_PARALLEL = 2): events 1-4 run and answer the first pair, 5-8 the second.
  const state = (i: number) => {
    const pair = i < 2 ? 0 : 4
    if (tick >= pair + 3 + (i % 2)) return 'answered'
    if (tick >= pair + 1) return 'running'
    return 'waiting'
  }
  const answered = LANES.filter((_, i) => state(i) === 'answered').length
  return (
    <div>
      <p className="text-[14px] font-medium text-ink">Agent</p>
      <p className="mt-1 text-[13.5px] text-mute">{done ? `Worked · ${clock}s` : `Working · ${tick} steps · ${clock}s`}</p>
      <div className="mt-3 rounded-[12px] border border-white/[0.08]">
        <div className="flex justify-between border-b border-white/[0.06] px-4 py-3 text-[14.5px]">
          <span className="font-medium text-ink">Four lanes</span>
          <span className="text-mute">{answered} of 4 answered</span>
        </div>
        {LANES.map((l, i) => {
          const s = state(i)
          return (
            <div key={l} className="flex items-center gap-3 border-b border-white/[0.05] px-4 py-3 text-[14px] last:border-0">
              <span className="text-ink">{l}</span>
              <span className={cn('text-[13px]', s === 'answered' ? 'text-pass' : s === 'running' ? 'text-ink' : 'text-mute')}>{s}</span>
              <span className="ml-auto flex items-center gap-3 text-[13px] text-mute">
                {s !== 'waiting' && '1 call'}
                {s === 'running' && <SquareIcon className="size-3.5" />}
              </span>
            </div>
          )
        })}
      </div>
      {done && <p className="mt-4 text-[13.5px] text-mute">the investigation finished: 4 of 4 lanes answered; every lane&apos;s own record is linked from this one</p>}
    </div>
  )
}
