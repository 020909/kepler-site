'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * Mask reveal, once: media unmasks bottom-up and text rises 12px, 700ms ease-out-expo,
 * when 20% of the block is visible. Content is visible by default; the effect is only
 * armed after hydration, so no-JS and reduced-motion readers see everything still.
 */
export function Reveal({ children, className, as: Tag = 'div', media = false }: { children: React.ReactNode; className?: string; as?: 'div' | 'section' | 'figure'; media?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.8) return // already on screen: leave it alone
    el.dataset.reveal = 'armed'
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.dataset.reveal = 'shown'
        io.disconnect()
      },
      { threshold: 0.2 },
    )
    // A clip-path inset of 100% makes Chrome report the element itself as never intersecting,
    // so masked media is observed through its parent.
    io.observe(media && el.parentElement ? el.parentElement : el)
    return () => io.disconnect()
  }, [media])

  return (
    <Tag ref={ref} className={cn(media ? 'reveal-media' : 'reveal-text', className)}>
      {children}
    </Tag>
  )
}
