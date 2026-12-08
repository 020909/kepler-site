"use client"

// Magic UI Hyper Text (https://magicui.design/docs/components/hyper-text), adapted for Kepler:
// keeps the text's case and face, renders the real text first (so it is the LCP element and
// readable without JS), decodes once, is silent to screen readers, and stays still under
// prefers-reduced-motion.

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/<>=+".split("")

interface HyperTextProps {
  children: string
  className?: string
  /** Total decode time in milliseconds */
  duration?: number
  /** Delay before the decode starts, in milliseconds */
  delay?: number
  /** Class applied to letters that are still scrambled */
  scrambledClassName?: string
}

export function HyperText({ children, className, duration = 900, delay = 0, scrambledClassName = "opacity-40" }: HyperTextProps) {
  const reduce = useReducedMotion()
  // Each scrambled glyph is drawn over the real letter, which keeps its width: no layout shift.
  const [letters, setLetters] = useState<{ ch: string; glyph: string | null }[] | null>(null)
  const frame = useRef<number | null>(null)

  useEffect(() => {
    if (reduce) return
    const text = children
    const start = performance.now() + delay
    const tick = (now: number) => {
      const progress = Math.max(0, Math.min((now - start) / duration, 1))
      const resolved = progress * text.length
      setLetters(
        text.split("").map((ch, i) =>
          ch === " " || i < resolved ? { ch, glyph: null } : { ch, glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)] },
        ),
      )
      if (progress < 1) frame.current = requestAnimationFrame(tick)
      else setLetters(null)
    }
    frame.current = requestAnimationFrame(tick)
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [children, delay, duration, reduce])

  if (!letters) return <span className={className}>{children}</span>

  return (
    <span className={cn("relative", className)}>
      <span className="sr-only">{children}</span>
      <span aria-hidden>
        {letters.map((l, i) => (
          l.glyph === null ? (
            <span key={i}>{l.ch}</span>
          ) : (
            <span key={i} className="relative">
              <span className="invisible">{l.ch}</span>
              <span className={cn("absolute inset-x-0 top-0 text-center", scrambledClassName)}>{l.glyph}</span>
            </span>
          )
        ))}
      </span>
    </span>
  )
}
