'use client'

import { useEffect, useState } from 'react'
import { ArrowDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { detectArch } from '@/lib/arch'
import type { Arch, ReleaseAsset } from '@/lib/releases'
import { cn } from '@/lib/utils'

/**
 * "Download for Mac". Starts on Apple Silicon, switches to Intel when the browser says so,
 * Both builds and their hashes are on /download.
 */
export function DownloadButton({ assets, size = 'lg', className }: { assets: ReleaseAsset[]; size?: 'default' | 'lg'; className?: string; showAlt?: boolean }) {
  const [arch, setArch] = useState<Arch>('arm64')

  useEffect(() => {
    detectArch().then((a) => {
      if (a) setArch(a)
    })
  }, [])

  const main = assets.find((a) => a.arch === arch)!

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <Button asChild size={size}>
        <a href={main.url} download data-arch={main.arch}>
          <ArrowDownIcon aria-hidden />
          Download for Mac
        </a>
      </Button>
    </div>
  )
}
