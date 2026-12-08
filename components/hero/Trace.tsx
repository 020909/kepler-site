import trace from '@/content/trace-pusht.json'

/** A real PushT episode's agent x position, drawn like an oscilloscope line. */
export function Trace({ className }: { className?: string }) {
  const xs = trace.agentX
  const min = Math.min(...xs)
  const max = Math.max(...xs)
  const W = 1000
  const H = 60
  const d = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${((i / (xs.length - 1)) * W).toFixed(1)} ${(H - ((x - min) / (max - min)) * H).toFixed(1)}`).join(' ')
  return (
    <figure className={className}>
      <svg viewBox={`0 -4 ${W} ${H + 8}`} preserveAspectRatio="none" className="h-14 w-full overflow-visible" aria-hidden>
        <line x1="0" x2={W} y1={H} y2={H} stroke="rgba(255,255,255,0.08)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d={d} fill="none" stroke="rgba(245,245,247,0.55)" strokeWidth="1" vectorEffect="non-scaling-stroke" pathLength={1} className="trace-draw" />
      </svg>
      <figcaption className="mt-2 font-mono text-[11px] tracking-[0.06em] text-mute uppercase tabular">
        {trace.task} · seed {trace.seed} · agent x · {xs.length} steps
      </figcaption>
    </figure>
  )
}
