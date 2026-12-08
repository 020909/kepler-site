'use client'

import { useEffect, useRef, useState } from 'react'
import type { RobotName } from '@/components/hero/robot-scene'
import { cn } from '@/lib/utils'

const ROBOTS: { name: RobotName; label: string }[] = [
  { name: 'panda', label: 'Franka Emika Panda' },
  { name: 'cf2', label: 'Bitcraze Crazyflie 2' },
  { name: 'g1', label: 'Unitree G1' },
  { name: 'drone', label: 'Ducted quadcopter' },
]

function hasWebGL() {
  try {
    return !!document.createElement('canvas').getContext('webgl2')
  } catch {
    return false
  }
}

/**
 * One MuJoCo Menagerie robot per visit, drawn as a point cloud that assembles out of noise.
 * three.js loads only after the page is idle; reduced motion or no WebGL shows a still render.
 */
export function HeroRobot({ className, fixed, failing, onPick }: { className?: string; fixed?: RobotName; failing?: boolean; onPick?: (label: string) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [robot, setRobot] = useState<(typeof ROBOTS)[number] | null>(null)
  const [mode, setMode] = useState<'pending' | 'live' | 'still'>('pending')

  useEffect(() => {
    const pick = fixed ? ROBOTS.find((r) => r.name === fixed)! : ROBOTS[Math.floor(Math.random() * 3)]
    // The robot is picked per visit on the client, so server and client markup agree.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRobot(pick)
    onPick?.(pick.label)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setMode(reduce || !hasWebGL() ? 'still' : 'live')
  }, [fixed, onPick])

  useEffect(() => {
    if (mode !== 'live' || !robot || !canvasRef.current) return
    const canvas = canvasRef.current
    let cancelled = false
    let scene: { play(): void; pause(): void; dispose(): void } | null = null
    let io: IntersectionObserver | null = null
    const onVisibility = () => (document.hidden ? scene?.pause() : scene?.play())

    const start = async () => {
      const mod = await import('@/components/hero/robot-scene')
      const points = await mod.loadPoints(robot.name)
      if (cancelled) return
      scene = mod.createScene(canvas, points, { animate: true, robot: robot.name, failing })
      io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? scene?.play() : scene?.pause()), { threshold: 0.01 })
      io.observe(canvas)
      document.addEventListener('visibilitychange', onVisibility)
    }
    const run = () => void start().catch(() => setMode('still'))
    const w = window as Window & typeof globalThis
    // three.js is ~0.5 MB: fetch it only after the page has loaded and the main thread is idle.
    let idle = 0
    const schedule = () => { idle = typeof w.requestIdleCallback === 'function' ? w.requestIdleCallback(run, { timeout: 3000 }) : w.setTimeout(run, 600) }
    if (document.readyState === 'complete') schedule()
    else w.addEventListener('load', schedule, { once: true })

    return () => {
      cancelled = true
      w.removeEventListener('load', schedule)
      if (typeof w.cancelIdleCallback === 'function') w.cancelIdleCallback(idle)
      else clearTimeout(idle)
      io?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      scene?.dispose()
    }
  }, [mode, robot, failing])

  return (
    <div className={cn('relative', className)} aria-hidden>
      {mode === 'live' && <canvas ref={canvasRef} className="absolute inset-0 size-full" />}
      {mode === 'still' && robot && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/media/robots/${robot.name}.png`} alt="" className="absolute inset-0 m-auto max-h-full w-auto object-contain opacity-90 mix-blend-screen" />
      )}
    </div>
  )
}
