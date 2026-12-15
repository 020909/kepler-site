import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** The public primary action: straight to /download, no form in the way. */
export function ApplyButton({ className, size = 'lg' }: { className?: string; size?: 'default' | 'lg' }) {
  return (
    <Button asChild size={size} className={cn('group', className)}>
      <Link href="/download">
        Download the beta
        <ArrowRightIcon aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </Button>
  )
}
