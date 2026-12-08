'use client'

import { useReducedMotion } from 'motion/react'
import { AnimatedSpan, Terminal, TypingAnimation } from '@/components/ui/terminal'

// Output lines follow bin/kepler-verify.mjs: `label.padEnd(9) + value`, exit 0 when intact, 1 when refused.
const LINES: { text: string; tone: string; typed?: boolean; gap?: boolean }[] = [
  { text: '$ kepler-verify ./result', tone: 'text-ink', typed: true },
  { text: 'files    N of N match the manifest', tone: 'text-mute' },
  { text: 'claim    <id> · complete · 7 of 7 pins', tone: 'text-mute' },
  { text: 'verdict  ok', tone: 'text-ink' },
  { text: 'exit 0', tone: 'text-mute' },
  { text: '# change one byte in any file it lists', tone: 'text-mute', gap: true },
  { text: '$ kepler-verify ./result', tone: 'text-ink', typed: true },
  { text: 'verdict  refused: <the file> hashes …, and the manifest says …', tone: 'text-fail' },
  { text: 'exit 1', tone: 'text-mute' },
]

export function VerifyTerminal({ className }: { className?: string }) {
  const reduce = useReducedMotion()
  const title = 'kepler-verify · output format'
  if (reduce) {
    return (
      <Terminal title={title} sequence={false} className={className}>
        {LINES.map((l, i) => <div key={i} className={`${l.tone}${l.gap ? ' pt-3' : ''}`}>{l.text}</div>)}
      </Terminal>
    )
  }
  return (
    <Terminal title={title} className={className}>
      {LINES.map((l, i) =>
        l.typed ? (
          <TypingAnimation key={i} duration={35} className={l.tone}>{l.text}</TypingAnimation>
        ) : (
          <AnimatedSpan key={i} className={`${l.tone}${l.gap ? ' pt-3' : ''}`}>{l.text}</AnimatedSpan>
        ),
      )}
    </Terminal>
  )
}
