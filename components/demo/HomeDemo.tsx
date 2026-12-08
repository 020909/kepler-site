'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpIcon, BoxIcon, ChartLineIcon, Code2Icon, DatabaseIcon, FolderIcon, GaugeIcon, HomeIcon, PlusIcon, ScanSearchIcon, ServerIcon, CircleCheckIcon } from 'lucide-react'
import { BorderBeam } from '@/components/ui/border-beam'
import { cn } from '@/lib/utils'

// A live rebuild of Kepler's Home screen (shipped 0.9.0-beta.1 layout). The result it lands on is the
// shipped example: lerobot/diffusion_pusht vs lerobot/vqbet_pusht, 50 PushT starts on a Kaggle T4
// (kepler-app site/stills/comparison-card.png, wall.png).
const TASK = 'Compare diffusion_pusht with vqbet_pusht on the same 50 PushT starts'
const STEPS = ['Same 50 starts for both models, seeds fixed', 'Running on a Kaggle T4', 'Paired interval and exact test']

type Phase = 'idle' | 'typing' | 'send' | 'running' | 'result'

export function HomeDemo({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [phase, setPhase] = useState<Phase>('result')
  const [typed, setTyped] = useState(0)
  const [steps, setSteps] = useState(0)

  // Lay the 1200×750 app out once and scale it to the frame, so it stays crisp at every width.
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / 1200))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const el = wrap.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timers: number[] = []
    let running = false
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms))
    const cycle = () => {
      timers.forEach(clearTimeout)
      timers = []
      setPhase('idle'); setTyped(0); setSteps(0)
      at(900, () => setPhase('typing'))
      for (let i = 1; i <= TASK.length; i++) at(900 + i * 38, () => setTyped(i))
      const t = 900 + TASK.length * 38
      at(t + 350, () => setPhase('send'))
      at(t + 700, () => setPhase('running'))
      STEPS.forEach((_, i) => at(t + 1300 + i * 750, () => setSteps(i + 1)))
      at(t + 1300 + STEPS.length * 750 + 500, () => setPhase('result'))
      at(t + 1300 + STEPS.length * 750 + 6000, cycle)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; cycle() }
      if (!e.isIntersecting && running) { running = false; timers.forEach(clearTimeout); timers = [] }
    }, { threshold: 0.35 })
    io.observe(el)
    return () => { io.disconnect(); timers.forEach(clearTimeout) }
  }, [])

  const zoomed = phase === 'send' || phase === 'running'

  return (
    <div className={cn('relative', className)}>
      <div ref={wrap} className="relative aspect-[1200/750] w-full overflow-hidden rounded-[10px] border border-hairline-strong bg-[#0b0b0e]" aria-label="Kepler's Home screen: a comparison task typed in, run, and its result" role="img">
        <div className="absolute left-0 top-0 origin-top-left" style={{ width: 1200, height: 750, transform: `scale(${scale})` }} aria-hidden>
          {/* camera: zooms into the task box while it runs, then back out */}
          <div className="absolute inset-0 transition-transform duration-700 [transition-timing-function:cubic-bezier(0.77,0,0.175,1)]"
            style={{ transformOrigin: '700px 290px', transform: zoomed ? 'scale(1.42)' : 'scale(1)' }}>
            <AppChrome />
            <main className="absolute inset-y-0 left-[220px] right-0">
              <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(80,110,160,0.14),transparent)]" />
              {/* Home */}
              <div className={cn('absolute inset-0 flex flex-col items-center pt-20 transition-[opacity,filter] duration-500', phase === 'result' ? 'opacity-0 blur-sm' : 'opacity-100')}>
                <KeplerMark className="size-16 opacity-60" />
                <p className="mt-5 text-[25px] tracking-[-0.01em] text-ink">What should the robot learn?</p>
                <div className="mt-8 w-[720px] rounded-[18px] border border-white/10 bg-black/40 p-1.5">
                  <div className="flex items-center gap-4 px-3 py-2 text-[13px] text-mute">
                    <span className="flex items-center gap-1.5"><FolderIcon className="size-3.5" /> No project</span>
                    <span className="flex items-center gap-1.5"><BoxIcon className="size-3.5" /> so101</span>
                  </div>
                  <div className="rounded-[14px] bg-[#1a1a1f] px-4 pb-3 pt-3.5">
                    <p className="h-6 text-[15px]">
                      {typed === 0 ? <span className="text-mute">Describe a task for the robot</span> : <span className="text-ink">{TASK.slice(0, typed)}</span>}
                      {(phase === 'typing' || phase === 'idle') && <span className="ml-0.5 inline-block h-[17px] w-px translate-y-[3px] animate-pulse bg-ink" />}
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-[13px]">
                      <PlusIcon className="size-4 text-mute" />
                      <span className="rounded-full bg-white/[0.07] px-3 py-1 text-ink">Run</span>
                      <span className="px-2 text-mute">Ask</span>
                      <span className="ml-2 rounded-full bg-white/[0.07] px-3 py-1 text-charcoal">kinematic <span className="text-mute">~5s</span></span>
                      <span className="text-mute">physics</span>
                      <span className={cn('ml-auto flex size-8 items-center justify-center rounded-full transition-[background-color,transform] duration-200', phase === 'send' ? 'scale-90 bg-ink text-canvas' : typed > 0 ? 'bg-ink text-canvas' : 'bg-white/20 text-canvas')}>
                        <ArrowUpIcon className="size-4" />
                      </span>
                    </div>
                  </div>
                </div>
                {/* run steps, under the task box */}
                <ul className={cn('mt-5 w-[720px] space-y-2 px-2 text-[13px] transition-opacity duration-300', phase === 'running' ? 'opacity-100' : 'opacity-0')}>
                  {STEPS.map((s, i) => (
                    <li key={s} className={cn('flex items-center gap-2 transition-[opacity,transform] duration-300', i < steps ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0')}>
                      <CircleCheckIcon className="size-3.5 text-pass" /> <span className="text-body">{s}</span>
                    </li>
                  ))}
                </ul>
                <div className={cn('mt-10 w-[720px] transition-opacity duration-300', phase === 'running' || phase === 'send' ? 'opacity-0' : 'opacity-100')}>
                  <p className="text-[13px] text-ink">Start from an example</p>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {[[GaugeIcon, 'Test a model', 'real runs: Diffusion Policy on PushT, pi0 on openpi'], [ScanSearchIcon, 'Find bad episodes', 'your dataset, any format, worst first'], [ChartLineIcon, 'Watch a training run', 'each new checkpoint tested against the last'], [ServerIcon, 'Test your model server', 'openpi or GR00T, on a simulator you pick']].map(([Icon, t, d]) => {
                      const I = Icon as typeof GaugeIcon
                      return (
                        <div key={t as string} className="rounded-[10px] border border-white/[0.08] bg-white/[0.015] p-3.5">
                          <span className="flex size-7 items-center justify-center rounded-md bg-white/[0.06]"><I className="size-3.5 text-body" /></span>
                          <p className="mt-3 text-[13.5px] font-medium text-ink">{t as string}</p>
                          <p className="mt-0.5 text-[12.5px] text-mute">{d as string}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
              {/* Result */}
              <div className={cn('absolute inset-0 flex items-start justify-center pt-16 transition-[opacity,transform,filter] duration-700 ease-out-expo', phase === 'result' ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-4 opacity-0 blur-sm')}>
                <Result />
              </div>
            </main>
          </div>
        </div>
        <span className="absolute bottom-3 right-3 rounded-full border border-hairline-strong bg-void/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-charcoal uppercase">Simulation only</span>
        <BorderBeam size={220} duration={9} colorFrom="#ffffff" colorTo="#6b6b75" borderWidth={1} />
      </div>
    </div>
  )
}

function AppChrome() {
  const nav = [[HomeIcon, 'Home'], [DatabaseIcon, 'Data'], [ChartLineIcon, 'Train'], [GaugeIcon, 'Evaluate'], [Code2Icon, 'Code']] as const
  return (
    <aside className="absolute inset-y-0 left-0 w-[220px] border-r border-white/[0.06] bg-[#0e0e12] px-3 py-4 text-[13.5px]">
      <div className="flex items-center gap-2 px-1.5"><KeplerMark className="size-[18px]" /><span className="font-medium text-ink">Kepler</span></div>
      <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/[0.08] px-2.5 py-2 text-ink"><PlusIcon className="size-3.5" /> New task</div>
      <ul className="mt-4 space-y-0.5">
        {nav.map(([Icon, n], i) => (
          <li key={n} className={cn('flex items-center gap-2.5 rounded-md px-2.5 py-1.5', i === 0 ? 'bg-white/[0.06] text-ink' : 'text-body')}>
            <Icon className="size-3.5 text-mute" /> {n}
          </li>
        ))}
      </ul>
    </aside>
  )
}

function Result() {
  return (
    <div className="w-[760px] rounded-[14px] border border-white/[0.09] bg-[#121216] p-7">
      <p className="text-[13px] text-mute">lerobot/diffusion_pusht vs lerobot/vqbet_pusht · PushT · Kaggle T4 · Unverified setup</p>
      <p className="mt-5 text-[30px] tracking-[-0.02em] text-ink">No clear difference yet</p>
      <div className="mt-5 space-y-3 text-[17px]">
        {[['lerobot/diffusion_pusht', '60%', '46%–72%', 60], ['lerobot/vqbet_pusht', '52%', '39%–65%', 52]].map(([n, p, ci, v]) => (
          <div key={n as string} className="grid grid-cols-[1fr_60px_110px] items-center gap-4">
            <span className="text-charcoal">{n as string}</span>
            <span className="text-right font-medium text-ink tabular">{p as string}</span>
            <span className="text-mute tabular">{ci as string}</span>
            <div className="col-span-3 h-1 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-ink/80" style={{ width: `${v}%` }} /></div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[14px] text-body tabular">−8 points · paired 95% −27 to 11 · p 0.54 · 50 pairs</p>
      <p className="mt-1 text-[13px] text-mute">Same starts for both. The interval crosses zero, so no winner is named.</p>
    </div>
  )
}

function KeplerMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('inline-block bg-ink', className)}
      style={{ maskImage: 'url(/kyros-logo.png)', WebkitMaskImage: 'url(/kyros-logo.png)', maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskPosition: 'center' }} />
  )
}
