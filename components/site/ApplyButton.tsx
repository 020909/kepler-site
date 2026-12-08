import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

/** The public primary action while the beta is invite-only: apply for Cohort 1. The dmg itself is on /download for invited testers. */
export function ApplyButton({ className, size = 'lg' }: { className?: string; size?: 'default' | 'lg' }) {
  return (
    <Button asChild size={size} className={cn('group', className)}>
      <Link href="/apply">
        Request beta access
        <ArrowRightIcon aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>
    </Button>
  )
}
