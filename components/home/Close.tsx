import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DownloadButton } from '@/components/site/DownloadButton'
import { BackgroundVideo } from '@/components/site/BackgroundVideo'
import { release } from '@/lib/releases'

export function Close() {
  return (
    <section className="relative isolate flex min-h-[90svh] items-end overflow-hidden bg-void">
      <BackgroundVideo name="close" label="MuJoCo renders: a humanoid in silhouette, then a Crazyflie drone drifting" className="-z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-void via-void/30 to-void/40" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-void/70 to-transparent" />
      <div className="mx-auto w-full max-w-bleed px-6 pb-16 md:px-12 md:pb-24 xl:px-16">
        <h2 className="display max-w-[12ch] text-[44px] text-ink md:text-[80px]">Built for the robot in the room</h2>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <DownloadButton assets={release.assets} />
          <Button asChild variant="outline" size="lg"><Link href="/docs">Docs <ArrowRightIcon aria-hidden /></Link></Button>
        </div>
      </div>
    </section>
  )
}
