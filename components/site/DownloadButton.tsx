'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { detectArch } from '@/lib/arch'
import type { Arch, ReleaseAsset } from '@/lib/releases'
import { formatMB } from '@/lib/releases'
import { cn } from '@/lib/utils'

/**
 * "Download for Mac". Starts on Apple Silicon, switches to Intel when the browser says so,
 * and always offers the other build beside it.
 */
export function DownloadButton({ assets, size = 'lg', className, showAlt = true }: { assets: ReleaseAsset[]; size?: 'default' | 'lg'; className?: string; showAlt?: boolean }) {
  const [arch, setArch] = useState<Arch>('arm64')

  useEffect(() => {
    detectArch().then((a) => {
      if (a) setArch(a)
    })
  }, [])

  const main = assets.find((a) => a.arch === arch)!
  const other = assets.find((a) => a.arch !== arch)!

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <Button asChild size={size}>
        <a href={main.url} download data-arch={main.arch}>
          <ArrowDownIcon aria-hidden />
          Download for Mac
        </a>
      </Button>
      {showAlt && (
        <p className="text-[12px] text-mute">
          <span className="font-mono tabular">{main.label} · {formatMB(main.bytes)}</span>
          <span aria-hidden> · </span>
          <a href={other.url} download className="underline decoration-hairline-strong underline-offset-4 transition-colors duration-[140ms] hover:text-ink">
            {other.label} build
          </a>
          <span aria-hidden> · </span>
          <Link href="/download" className="underline decoration-hairline-strong underline-offset-4 transition-colors duration-[140ms] hover:text-ink">SHA-256</Link>
        </p>
      )}
    </div>
  )
}
