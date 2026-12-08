'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Muted, looping background clip (our own MuJoCo renders). Plays only while on screen,
 * and shows the poster frame instead under prefers-reduced-motion.
 */
type Chapter = { at: number; label: string }

export function BackgroundVideo({ name, className, label, chapters }: { name: 'reel' | 'close' | 'thennow'; className?: string; label: string; chapters?: Chapter[] }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [still, setStill] = useState(false)
  const [chapter, setChapter] = useState(chapters?.[0]?.label ?? '')

  useEffect(() => {
    const v = ref.current
    if (!v || !chapters) return
    const on = () => setChapter([...chapters].reverse().find((c) => v.currentTime >= c.at)?.label ?? '')
    v.addEventListener('timeupdate', on)
    return () => v.removeEventListener('timeupdate', on)
  }, [chapters, still])

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStill(true)
      return
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => setStill(true)) : v.pause()), { threshold: 0.05 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const poster = `/media/video/${name}-poster.jpg`
  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} role="img" aria-label={label}>
      {still ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={poster} alt="" className="size-full object-cover" />
      ) : (
        <video ref={ref} className="size-full object-cover" muted loop playsInline preload="metadata" poster={poster} aria-hidden>
          <source src={`/media/video/${name}.webm`} type="video/webm" />
          <source src={`/media/video/${name}.mp4`} type="video/mp4" />
        </video>
      )}
      {chapters && !still && (
        <p aria-hidden className="absolute bottom-6 right-6 font-mono text-[12px] tracking-[0.08em] text-ink/70 uppercase md:bottom-10 md:right-12 xl:right-16">{chapter}</p>
      )}
    </div>
  )
}
