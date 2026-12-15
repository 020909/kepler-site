'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { MenuIcon } from 'lucide-react'
import { DesktopNav } from '@/components/site/CompanyMenu'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Logo } from '@/components/site/Logo'
import { GitHubMark, GitHubStarButton } from '@/components/site/GitHubLink'
import { GITHUB_URL, NAV } from '@/lib/site'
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
          <DesktopNav items={NAV} active={active} />
        </nav>

        <div className="flex items-center gap-2">
          <GitHubStarButton className="nav-in hidden md:inline-flex" style={{ animationDelay: '200ms' }} />
          <Button asChild variant="ghost" size="icon-sm" className="md:hidden">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Kepler on GitHub">
              <GitHubMark />
            </a>
          </Button>
          <Button asChild size="sm" className="nav-in hidden md:inline-flex" style={{ animationDelay: '240ms' }}>
            <Link href="/download">Download the beta</Link>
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
                  {[...NAV.flatMap((n) => (n.children ? [{ href: n.href, label: n.label }, ...n.children.filter((c) => !c.href.includes('#'))] : [n])), { href: '/download', label: 'Download the beta' }].map((item) => (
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
