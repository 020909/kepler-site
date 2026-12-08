/* eslint-disable @next/next/no-img-element */
import type { StackItem } from '@/content/stack'
import { cn } from '@/lib/utils'

/** A tool's logo in its own colours, with its name unless the logo is already a wordmark. */
export function StackLogo({ item, size = 28, showName = true, className }: { item: StackItem; size?: number; showName?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-3', className)}>
      {item.logo ? (
        <img src={`/media/logos/${item.logo}`} alt={item.wordmark || !showName ? item.name : ''} height={size} style={{ height: item.wordmark ? size * 1.05 : size, width: 'auto' }} className="shrink-0" />
      ) : (
        <span aria-hidden className="flex shrink-0 items-center justify-center rounded-md bg-white/[0.08] font-mono text-ink" style={{ height: size, minWidth: size, fontSize: size * 0.55 }}>{item.glyph}</span>
      )}
      {showName && !item.wordmark && <span className="whitespace-nowrap text-[17px] text-ink">{item.name}</span>}
    </span>
  )
}
