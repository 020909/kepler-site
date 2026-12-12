'use client'

import Link from 'next/link'
import { ArrowRightIcon, BriefcaseIcon, CompassIcon, LayersIcon, MessageSquareIcon } from 'lucide-react'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu'
import { POSTS } from '@/content/posts'
import type { NavChild, NavItem } from '@/lib/site'
import { cn } from '@/lib/utils'

const ICONS: Record<NavChild['icon'], typeof CompassIcon> = { why: CompassIcon, how: LayersIcon, careers: BriefcaseIcon, contact: MessageSquareIcon }
const latest = [...POSTS].sort((a, b) => b.published.localeCompare(a.published))[0]
const linkClass = 'whitespace-nowrap rounded-full px-3 py-1.5 text-[12.5px] font-medium tracking-[0.06em] uppercase transition-colors duration-[140ms] ease-snap hover:text-ink'

/** The centred desktop nav. Company opens a two-column panel; everything else is a plain link. */
export function DesktopNav({ items, active }: { items: readonly NavItem[]; active: (href: string) => boolean }) {
  return (
    <NavigationMenu viewport={false} delayDuration={80}>
      <NavigationMenuList className="gap-1">
        {items.map((item, i) => (
          <NavigationMenuItem key={item.href} className="nav-in" style={{ animationDelay: `${(i + 1) * 40}ms` }}>
            {item.children ? (
              <>
                <NavigationMenuTrigger
                  className={cn(linkClass, 'h-auto bg-transparent hover:bg-transparent focus:bg-transparent data-open:bg-transparent data-open:hover:bg-transparent data-open:text-ink', active(item.href) ? 'text-ink' : 'text-body')}>
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent
                  className="!left-1/2 !mt-3 !-translate-x-1/2 !rounded-[16px] !bg-[#0c0c0f] !p-2 !shadow-none !ring-white/[0.09] md:w-[640px]">
                  <div className="grid grid-cols-[1.15fr_1fr] gap-2">
                    <ul className="flex flex-col gap-0.5">
                      {item.children.map((c) => {
                        const Icon = ICONS[c.icon]
                        return (
                          <li key={c.href}>
                            <NavigationMenuLink asChild>
                              <Link href={c.href} className="group/link flex !items-start gap-3.5 !rounded-[10px] !p-3 hover:!bg-white/[0.05] focus:!bg-white/[0.05]">
                                <span className="flex size-9 shrink-0 items-center justify-center rounded-[9px] border border-white/[0.08] bg-white/[0.03] text-body transition-colors duration-200 group-hover/link:text-ink">
                                  <Icon className="!size-4" strokeWidth={1.6} />
                                </span>
                                <span className="flex flex-col">
                                  <span className="text-[14px] font-medium text-ink">{c.label}</span>
                                  <span className="mt-0.5 text-[13px] leading-snug text-mute">{c.detail}</span>
                                </span>
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        )
                      })}
                    </ul>
                    <NavigationMenuLink asChild>
                      <Link href={`/research/${latest.slug}`}
                        className="group/feat relative !flex !flex-col !items-start justify-end overflow-hidden !rounded-[12px] border border-white/[0.07] !p-5 hover:!bg-transparent focus:!bg-transparent">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/media/robots/g1.png" alt="" aria-hidden className="absolute -right-10 -top-6 h-[120%] w-auto opacity-40 transition-transform duration-500 ease-out group-hover/feat:scale-[1.04]" />
                        <span aria-hidden className="absolute inset-0 bg-linear-to-t from-[#0c0c0f] via-[#0c0c0f]/70 to-transparent" />
                        <span className="relative text-[11.5px] font-medium tracking-[0.08em] text-mute uppercase">Latest research</span>
                        <span className="relative mt-2 text-[16px] leading-snug font-medium text-ink">{latest.title}</span>
                        <span className="relative mt-3 flex items-center gap-1.5 text-[13px] text-body">
                          {latest.category} · {latest.minutes} min
                          <ArrowRightIcon className="!size-3.5 transition-transform duration-200 group-hover/feat:translate-x-0.5" />
                        </span>
                      </Link>
                    </NavigationMenuLink>
                  </div>
                </NavigationMenuContent>
              </>
            ) : (
              <NavigationMenuLink asChild>
                <Link href={item.href} aria-current={active(item.href) ? 'page' : undefined}
                  className={cn(linkClass, 'hover:!bg-transparent focus:!bg-transparent', active(item.href) ? 'text-ink' : 'text-body')}>
                  {item.label}
                </Link>
              </NavigationMenuLink>
            )}
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  )
}
