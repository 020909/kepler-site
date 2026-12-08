'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

// Real captures of Kepler at kepler-app HEAD (docs/captures/*-1440x900-dark.png), shown at their own 1440×900
// size and scaled to the frame. The only things drawn on top are masks in the app's own background colours,
// lifted in order, plus the typed question. Nothing in a capture is redrawn or invented.

const W = 1440
const H = 900
const BG = '#070709'

type Mask = { x: number; y: number; w: number; h: number; at: number; bg?: string; wipe?: boolean }
type Scene = { key: string; label: string; src: string; alt: string; masks: Mask[]; type?: { text: string; x: number; y: number; w: number }; length: number }

const ASK = 'Compare the episode failures with the clean demonstrations'
const TYPE_MS = 32
const SENT = 700 + ASK.length * TYPE_MS + 400

const SCENES: Scene[] = [
  {
    key: 'ask',
    label: 'Ask four lanes',
    src: '/media/app/lanes.webp',
    alt: 'Kepler Home: the question "Compare the episode failures with the clean demonstrations" answered by four lanes: Data curator, Simulation auditor, Evaluation judge and Patch architect.',
    type: { text: ASK, x: 486, y: 810, w: 640 },
    masks: [
      { x: 760, y: 95, w: 440, h: 56, at: SENT },
      { x: 470, y: 155, w: 732, h: 368, at: SENT + 500 },
      { x: 481, y: 206, w: 709, h: 97, at: SENT + 1100 },
      { x: 481, y: 304, w: 709, h: 84, at: SENT + 1800 },
      { x: 481, y: 389, w: 709, h: 60, at: SENT + 2500 },
      { x: 481, y: 450, w: 709, h: 62, at: SENT + 3200 },
      { x: 470, y: 535, w: 760, h: 100, at: SENT + 3800 },
    ],
    length: SENT + 7600,
  },
  {
    key: 'data',
    label: 'Find bad episodes',
    src: '/media/app/data.webp',
    alt: 'Kepler Data: a LeRobot v3 PushT dataset, 14 of 206 episodes need a look, ranked worst quality first with Jerky and Shaky flags and the second they happen.',
    masks: [
      { x: 415, y: 180, w: 520, h: 34, at: 500 },
      ...Array.from({ length: 12 }, (_, i) => ({ x: 422, y: 276 + i * 44, w: 828, h: 44, at: 900 + i * 110 })),
    ],
    length: 7000,
  },
  {
    key: 'evaluate',
    label: 'Compare two models',
    src: '/media/app/evaluate.webp',
    alt: 'Kepler Evaluate: smolvla_libero against pi05_libero_finetuned_v044 on LIBERO Spatial. 70% against 90%, +20 points, 13 to 29, p < 0.001, 100 pairs, stopped early.',
    masks: [
      { x: 415, y: 205, w: 840, h: 66, at: 500 },
      { x: 418, y: 278, w: 838, h: 152, at: 1200 },
    ],
    length: 7000,
  },
  {
    key: 'replay',
    label: 'Replay side by side',
    src: '/media/app/replay.webp',
    alt: 'Kepler side by side replay: suspect episode 5 against its closest demonstration, episode 6, with their joint paths overlaid and the most different dimension shaded.',
    masks: [{ x: 199, y: 439, w: 1043, h: 274, at: 600, bg: '#050507', wipe: true }],
    length: 7000,
  },
]

export function HomeDemo({ className }: { className?: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const [i, setI] = useState(0)
  const [t, setT] = useState(0) // ms since this scene started
  const [auto, setAuto] = useState(true)
  const [visible, setVisible] = useState(false)
  const scene = SCENES[i]

  useEffect(() => {
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W))
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => { ro.disconnect(); io.disconnect() }
  }, [])

  useEffect(() => {
    if (!visible) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setT(1e9)
      return
    }
    setT(0)
    const start = performance.now()
    let raf = 0
    const loop = (now: number) => {
      const e = now - start
      setT(e)
      if (e >= scene.length) {
        if (auto) setI((n) => (n + 1) % SCENES.length)
        return
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [i, visible, auto, scene.length])

  const typed = scene.type ? Math.max(0, Math.min(scene.type.text.length, Math.floor((t - 700) / TYPE_MS))) : 0

  return (
    <div className={className}>
      <div role="tablist" aria-label="Kepler screens" className="mb-6 flex flex-wrap gap-2">
        {SCENES.map((s, n) => (
          <button key={s.key} role="tab" aria-selected={n === i} onClick={() => { setAuto(false); setI(n) }}
            className={cn('h-9 rounded-full px-4 text-[14px] transition-colors duration-[140ms]', n === i ? 'bg-ink text-canvas' : 'border border-hairline-strong text-body hover:text-ink')}>
            {s.label}
          </button>
        ))}
      </div>
      <div ref={frame} className="relative aspect-[1440/900] w-full overflow-hidden rounded-[12px] border border-hairline-strong" style={{ background: BG }}>
        {SCENES.map((s, n) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.key} src={s.src} alt={n === i ? s.alt : ''} aria-hidden={n !== i} width={W} height={H} loading={n === 0 ? 'eager' : 'lazy'} decoding="async"
            className={cn('absolute inset-0 size-full transition-opacity duration-500', n === i ? 'opacity-100' : 'opacity-0')} />
        ))}
        <div aria-hidden className="absolute left-0 top-0 origin-top-left" style={{ width: W, height: H, transform: `scale(${scale})` }}>
          {scene.masks.map((m, n) => {
            const open = t >= m.at
            return (
              <div key={`${scene.key}-${n}`} className="absolute"
                style={{
                  left: m.x, top: m.y, width: m.w, height: m.h, background: m.bg ?? BG,
                  transformOrigin: 'right center',
                  transform: m.wipe && open ? 'scaleX(0)' : 'scaleX(1)',
                  opacity: !m.wipe && open ? 0 : 1,
                  transition: m.wipe ? 'transform 2600ms cubic-bezier(0.45,0,0.2,1)' : 'opacity 450ms cubic-bezier(0.23,1,0.32,1)',
                }} />
            )
          })}
          {scene.type && t < SENT && (
            <div className="absolute flex items-center text-[14.5px]" style={{ left: scene.type.x, top: scene.type.y, width: scene.type.w, height: 26, background: '#15151a', paddingLeft: 7 }}>
              {typed === 0
                ? <span style={{ color: '#5d5e6a' }}>Ask about your runs, takes and code, or / for a skill</span>
                : <span className="text-ink">{scene.type.text.slice(0, typed)}</span>}
              <span className="ml-px inline-block h-[17px] w-px animate-pulse bg-ink" />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
