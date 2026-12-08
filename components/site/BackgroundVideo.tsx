'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

/**
 * Muted, looping background clip (our own MuJoCo renders). Plays only while on screen,
 * and shows the poster frame instead under prefers-reduced-motion.
 */
export function BackgroundVideo({ name, className, label }: { name: 'reel' | 'close'; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [still, setStill] = useState(false)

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
    </div>
  )
}
