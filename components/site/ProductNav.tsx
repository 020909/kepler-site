'use client'

import { useEffect, useState } from 'react'
import { DownloadButton } from '@/components/site/DownloadButton'
import type { ReleaseAsset } from '@/lib/releases'
import { cn } from '@/lib/utils'

/** 1X-style sticky sub-nav: stations on the left, Download always one click away. */
export function ProductNav({ stations, assets }: { stations: { id: string; name: string }[]; assets: ReleaseAsset[] }) {
  const [active, setActive] = useState(stations[0]?.id)
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
    }, { rootMargin: '-40% 0px -55% 0px' })
    stations.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [stations])

  return (
    <div className="sticky top-16 z-40 border-y border-hairline bg-canvas/85 backdrop-blur-[20px]">
      <div className="mx-auto flex h-14 max-w-content items-center justify-between gap-4 px-6 md:px-12 xl:px-16">
        <nav aria-label="Stations" className="-mx-1 flex min-w-0 overflow-x-auto [scrollbar-width:none]">
          {stations.map((s) => (
            <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined}
              className={cn('shrink-0 rounded-full px-3 py-1.5 text-[13px] transition-colors duration-[140ms]', active === s.id ? 'bg-white/[0.06] text-ink' : 'text-mute hover:text-ink')}>
              {s.name}
            </a>
          ))}
        </nav>
        <DownloadButton assets={assets} size="default" showAlt={false} className="hidden shrink-0 sm:flex [&_a]:h-8 [&_a]:px-3.5 [&_a]:text-[13px]" />
      </div>
    </div>
  )
}
