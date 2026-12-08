import Link from 'next/link'
import { cn } from '@/lib/utils'

/** The Kyros mark, drawn in ink through a mask so it follows the palette. */
export function Mark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('inline-block size-5 bg-ink', className)}
      style={{ maskImage: 'url(/kyros-logo.png)', WebkitMaskImage: 'url(/kyros-logo.png)', maskSize: 'contain', WebkitMaskSize: 'contain', maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat', maskPosition: 'center' }}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Kyros Labs, home" className={cn('group inline-flex items-center gap-2.5 text-ink', className)}>
      <Mark className="size-[22px] transition-opacity duration-[140ms] group-hover:opacity-80" />
      <span className="text-[15px] font-medium tracking-[-0.01em]">Kyros Labs</span>
    </Link>
  )
}
