'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { DOCS, docHref } from '@/lib/docs-meta'
import { cn } from '@/lib/utils'

export function DocsNav() {
  const pathname = usePathname()
  const groups = [...new Set(DOCS.map((d) => d.group))]
  const current = DOCS.find((d) => docHref(d) === pathname)
  return (
    <>
      <details className="group mt-4 rounded-[6px] border border-hairline-strong lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-[14px] text-ink">
          {current?.title ?? 'All docs'}
          <span className="font-mono text-[11px] text-mute group-open:hidden">All docs</span>
        </summary>
        <ul className="border-t border-hairline px-2 py-2">
          {DOCS.map((d) => (
            <li key={d.file}>
              <Link href={docHref(d)} className="block rounded-[6px] px-2.5 py-2 text-[14px] text-body hover:text-ink">{d.title}</Link>
            </li>
          ))}
        </ul>
      </details>
    <nav aria-label="Docs" className="mt-8 hidden lg:block">
      {groups.map((g) => (
        <div key={g} className="mb-7">
          <h2 className="font-mono text-[11px] font-medium tracking-[0.08em] text-mute uppercase">{g}</h2>
          <ul className="mt-3 space-y-1">
            {DOCS.filter((d) => d.group === g).map((d) => {
              const href = docHref(d)
              const active = pathname === href
              return (
                <li key={href}>
                  <Link href={href} aria-current={active ? 'page' : undefined}
                    className={cn('block rounded-[6px] px-2.5 py-1.5 text-[14px] transition-colors duration-[140ms]', active ? 'bg-white/[0.05] text-ink' : 'text-mute hover:text-ink')}>
                    {d.title}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
    </>
  )
}
