import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DownloadButton } from '@/components/site/DownloadButton'
import { BackgroundVideo } from '@/components/site/BackgroundVideo'
import { release } from '@/lib/releases'
import { THEN_NOW } from '@/content/then-now'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void">
      <BackgroundVideo name="thennow" className="-z-20" chapters={THEN_NOW}
        label="Robots then and now: a 1941 factory, the Elektro robot at the 1939 World's Fair, 1944 assembly lines, NASA's Perseverance rover on Mars in 2021, and Kepler's MuJoCo simulations" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-void via-void/20 to-void/10" />
      <div className="mx-auto flex w-full max-w-bleed flex-1 flex-col justify-end px-6 pb-14 pt-28 md:px-12 md:pb-20 xl:px-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="display max-w-[14ch] text-[44px] text-ink sm:text-[64px] lg:text-[88px]">Test physical AI fairly</h1>
          <div className="max-w-[380px] lg:pb-3">
            <p className="text-[18px] leading-relaxed text-body">Catch the bad episodes. Prove what changed. A Mac app, free during beta.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <DownloadButton assets={release.assets} />
              <Button asChild variant="outline" size="lg"><Link href="/docs">Docs <ArrowRightIcon aria-hidden /></Link></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
