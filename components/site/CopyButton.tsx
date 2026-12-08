'use client'

import { useState } from 'react'
import { CheckIcon, CopyIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CopyButton({ value, label = 'Copy', className }: { value: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false)
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(value)
        setDone(true)
        setTimeout(() => setDone(false), 1600)
      }}
      className={cn('inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border border-hairline-strong px-2.5 text-[12px] text-body transition-colors duration-[140ms] hover:text-ink active:scale-[0.97]', className)}
      aria-label={done ? 'Copied' : `${label} to clipboard`}
    >
      {done ? <CheckIcon className="size-3.5" aria-hidden /> : <CopyIcon className="size-3.5" aria-hidden />}
      <span aria-live="polite">{done ? 'Copied' : label}</span>
    </button>
  )
}
