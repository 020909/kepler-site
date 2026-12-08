'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDownIcon, MenuIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/site/Logo'
import { NAV } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const [hidden, setHidden] = useState(false)

  // Hide while scrolling down, show again on any scroll up (and always near the top).
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 80)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 h-16 transition-transform duration-500 ease-out-expo',
        hidden ? '-translate-y-full' : 'translate-y-0',
      )}
    >
      <div className="mx-auto flex h-full max-w-bleed items-center justify-between px-6 md:px-12 xl:px-16">
        <Logo className="nav-in" />

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item, i) => (
              <li key={item.href} className="nav-in group relative" style={{ animationDelay: `${(i + 1) * 40}ms` }}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? 'page' : undefined}
                  aria-haspopup={item.children ? 'true' : undefined}
                  className={cn(
                    'flex items-center gap-1 rounded-full px-3 py-1.5 text-[12.5px] font-medium tracking-[0.06em] uppercase transition-colors duration-[140ms] ease-snap hover:text-ink',
                    active(item.href) ? 'text-ink' : 'text-body',
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDownIcon aria-hidden className="size-3 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="w-56 rounded-[10px] border border-hairline-strong bg-elevated/95 p-1.5 backdrop-blur-xl">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-[6px] px-3 py-2.5 text-[14px] text-body transition-colors duration-[140ms] hover:bg-white/[0.06] hover:text-ink">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="nav-in hidden md:inline-flex" style={{ animationDelay: '240ms' }}>
            <Link href="/download">Download</Link>
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu">
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="top" className="h-dvh overflow-y-auto border-none bg-canvas px-5 pt-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <nav aria-label="Main" className="mt-10">
                <ul className="flex flex-col">
                  {[...NAV.flatMap((n) => (n.children ? [{ href: n.href, label: n.label }, ...n.children.filter((c) => !c.href.includes('#'))] : [n])), { href: '/download', label: 'Download' }].map((item) => (
                    <li key={item.href} className="border-b border-hairline">
                      <SheetClose asChild>
                        <Link href={item.href} className="block py-4 text-[20px] font-medium text-ink">
                          {item.label}
                        </Link>
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
