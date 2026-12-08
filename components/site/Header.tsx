'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/site/Logo'
import { NAV } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 h-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out-expo',
        scrolled ? 'border-hairline bg-elevated/80 backdrop-blur-[20px]' : 'border-transparent bg-transparent',
      )}
    >
      <div className="mx-auto flex h-full max-w-bleed items-center justify-between px-6 md:px-12 xl:px-16">
        <Logo className="nav-in" />

        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item, i) => (
              <li key={item.href} className="nav-in" style={{ animationDelay: `${(i + 1) * 40}ms` }}>
                <Link
                  href={item.href}
                  aria-current={active(item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-[12.5px] font-medium tracking-[0.06em] uppercase transition-colors duration-[140ms] ease-snap hover:text-ink',
                    active(item.href) ? 'text-ink' : 'text-mute',
                  )}
                >
                  {item.label}
                </Link>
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
            <SheetContent side="top" className="h-dvh border-none bg-canvas px-5 pt-5">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <Logo />
              <nav aria-label="Main" className="mt-10">
                <ul className="flex flex-col">
                  {[...NAV, { href: '/download', label: 'Download' }].map((item) => (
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
