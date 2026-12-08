'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { PauseIcon, PlayIcon } from 'lucide-react'
import data from '@/content/replay-pusht.json'
import { cn } from '@/lib/utils'

// A real Kepler model test, replayed from its audit log (kepler-app examples/model-tests/diffusion-vs-vqbet-pusht,
// seed 1000): agent position, block pose and contact at every step, for both models on the same start.
// The T is drawn from gym-pusht's own geometry (two boxes, rotated about their centre of gravity).

const STEPS = data.models[0].agent.length - 1
const T_PATH = 'M-60 -45 L60 -45 L60 -15 L15 -15 L15 75 L-15 75 L-15 -15 L-60 -15 Z'
const deg = (r: number) => (r * 180) / Math.PI

function Arena({ m, step }: { m: (typeof data.models)[number]; step: number }) {
  const [bx, by, ba] = m.block[step]
  const [ax, ay] = m.agent[step]
  const touching = m.contact[step] === 1
  const trail = m.agent.slice(0, step + 1).map(([x, y]) => `${x},${y}`).join(' ')
  const [gx, gy, ga] = data.goal
  return (
    <svg viewBox="80 76 400 320" className="block w-full" role="img" aria-label={`${m.id} at step ${step}`}>
      <rect width="512" height="512" fill="#0b0b0e" />
      {Array.from({ length: 7 }, (_, i) => (i + 1) * 64).map((v) => (
        <g key={v} stroke="rgba(255,255,255,0.04)">
          <line x1={v} y1="0" x2={v} y2="512" />
          <line x1="0" y1={v} x2="512" y2={v} />
        </g>
      ))}
      <path d={T_PATH} transform={`translate(${gx} ${gy}) rotate(${deg(ga)})`} fill="rgba(89,212,153,0.06)" stroke="rgba(89,212,153,0.7)" strokeDasharray="5 4" strokeWidth="1.5" />
      <polyline points={trail} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinejoin="round" />
      <path d={T_PATH} transform={`translate(${bx} ${by}) rotate(${deg(ba)})`} fill="rgba(245,245,247,0.14)" stroke="rgba(245,245,247,0.8)" strokeWidth="2" />
      <circle cx={ax} cy={ay} r="15" fill="#3B82F6" />
      {touching && <circle cx={ax} cy={ay} r="24" fill="none" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="2" />}
    </svg>
  )
}

export function PushtReplay({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPlaying(false); setStep(STEPS)
    }
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || !visible) return
    let raf = 0
    let last = performance.now()
    let acc = 0
    const tick = (now: number) => {
      acc += now - last
      last = now
      // 30 steps a second; hold the last frame for a beat, then loop.
      if (acc >= 1000 / 30) {
        acc = 0
        setStep((s) => (s >= STEPS + 45 ? 0 : s + 1))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, visible])

  const shown = Math.min(step, STEPS)
  const maxGap = useMemo(() => Math.max(...data.models.flatMap((m) => m.gap)), [])
  const line = (g: number[]) => g.map((v, i) => `${(i / STEPS) * 1000},${100 - (v / maxGap) * 92}`).join(' ')
  const [a, b] = data.models

  return (
    <div ref={ref} className={cn('overflow-hidden rounded-[14px] border border-hairline-strong bg-canvas', className)}>
      <div className="flex items-center justify-between gap-4 border-b border-hairline px-5 py-3.5 text-[14px]">
        <p className="text-ink">PushT <span className="text-mute">· seed {data.seed} · same start for both</span></p>
        <div className="flex items-center gap-4">
          <span className="font-mono text-[12px] text-mute tabular">step {String(shown).padStart(3, '0')} / {STEPS}</span>
          <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause replay' : 'Play replay'}
            className="flex size-8 items-center justify-center rounded-full border border-hairline-strong text-body transition-colors duration-[140ms] hover:text-ink">
            {playing ? <PauseIcon className="size-3.5" /> : <PlayIcon className="size-3.5" />}
          </button>
        </div>
      </div>
      <div className="grid gap-px bg-hairline sm:grid-cols-2">
        {[a, b].map((m) => (
          <div key={m.label} className="bg-canvas">
            <div className="flex items-center justify-between px-5 py-3 text-[13.5px]">
              <span className="font-mono text-ink">{m.id}</span>
              <span className={cn('rounded-full px-2.5 py-0.5 text-[12.5px]', m.maxReward > 0.5 ? 'bg-pass/10 text-pass' : 'bg-fail/10 text-fail')}>
                max reward {m.maxReward.toFixed(2)}
              </span>
            </div>
            <Arena m={m} step={shown} />
          </div>
        ))}
      </div>
      <div className="border-t border-hairline px-5 pb-4 pt-3">
        <div className="flex items-center justify-between text-[12.5px] text-mute">
          <span>distance to the goal pose</span>
          <span className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><span className="h-px w-4 bg-ink" />{a.id.split('/')[1]}</span>
            <span className="flex items-center gap-1.5"><span className="h-px w-4 border-t border-dashed border-mute" />{b.id.split('/')[1]}</span>
          </span>
        </div>
        <svg viewBox="0 0 1000 110" preserveAspectRatio="none" className="mt-2 block h-[90px] w-full" aria-hidden>
          {a.contact.map((c, i) => (c ? <rect key={i} x={(i / STEPS) * 1000} y="104" width={1000 / STEPS} height="6" fill="#3B82F6" opacity="0.6" /> : null))}
          <polyline points={line(b.gap)} fill="none" stroke="#87888F" strokeWidth="1.5" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
          <polyline points={line(a.gap)} fill="none" stroke="#F5F5F7" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          <line x1={(shown / STEPS) * 1000} x2={(shown / STEPS) * 1000} y1="0" y2="110" stroke="#3B82F6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <input type="range" min={0} max={STEPS} value={shown} aria-label="Scrub the replay"
          onChange={(e) => { setPlaying(false); setStep(Number(e.target.value)) }}
          className="mt-3 w-full accent-[#3B82F6]" />
      </div>
    </div>
  )
}
