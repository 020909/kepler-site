import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DownloadButton } from '@/components/site/DownloadButton'
import { HeroRobot } from '@/components/hero/HeroRobot'
import { release } from '@/lib/releases'

export function Close() {
  return (
    <section className="relative isolate overflow-hidden bg-void py-32 md:py-44">
      <HeroRobot fixed="g1" className="absolute inset-y-0 right-0 -z-10 w-full opacity-40 md:w-1/2 md:opacity-80" />
      <div className="relative mx-auto max-w-content px-5 md:px-10">
        <h2 className="max-w-xl text-[44px] font-medium leading-[1.02] tracking-[-0.035em] md:text-[64px]">Built for the robot in the room.</h2>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <DownloadButton assets={release.assets} />
          <Button asChild variant="outline" size="lg">
            <Link href="/docs">Read the docs <ArrowRightIcon aria-hidden /></Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
