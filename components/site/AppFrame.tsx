import { cn } from '@/lib/utils'

/** A real 1440×900 capture of the app, framed. `crop` shows only the top N source pixels.
 * Loaded eagerly (they are 20–70 KB each) so a fast scroll or a full-page capture never shows an empty frame. */
export function AppFrame({ src, alt, crop, className, priority }: { src: string; alt: string; crop?: number; className?: string; priority?: boolean }) {
  return (
    <div className={cn('overflow-hidden rounded-[14px] border border-hairline-strong bg-canvas', className)} style={{ aspectRatio: `1440 / ${crop ?? 900}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={1440} height={900} loading="eager" fetchPriority={priority ? 'high' : 'low'} decoding="async" className="block w-full" />
    </div>
  )
}
