import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { HyperText } from '@/components/ui/hyper-text'
import { Button } from '@/components/ui/button'
import { DownloadButton } from '@/components/site/DownloadButton'
import { HeroRobot } from '@/components/hero/HeroRobot'
import { Trace } from '@/components/hero/Trace'
import { release } from '@/lib/releases'

export function Hero() {
  return (
    <section className="grain relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void">
      <HeroRobot className="absolute inset-x-0 top-16 -z-10 h-[22svh] opacity-90 md:inset-y-auto md:bottom-[12%] md:left-[42%] md:right-0 md:top-[8%] md:h-auto md:opacity-100" />
      {/* Soft floor so the text column always reads over the cloud on narrow screens. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-linear-to-t from-void via-void/80 to-transparent md:h-1/2 md:via-void/40" />

      <div className="mx-auto flex w-full max-w-bleed flex-1 flex-col justify-end px-5 pb-10 pt-28 md:px-10 md:pb-14">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,640px)_1fr]">
          <div>
            <h1 className="text-[38px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-[46px] md:text-hero">
              Test robot models fairly.{' '}
              <span className="text-mute">Catch the bad episodes. Prove what changed.</span>
            </h1>
            <p className="mt-6 max-w-[460px] text-[17px] leading-relaxed text-body">
              Kepler is a Mac app for robot learning. Two checkpoints on the same starts, with an interval you can defend. Your dataset ranked worst first. A signed result a colleague can check without installing anything.
            </p>
            <div className="mt-9 flex flex-wrap items-start gap-3">
              <DownloadButton assets={release.assets} />
              <Button asChild variant="outline" size="lg">
                <Link href="/docs">
                  Read the docs <ArrowRightIcon aria-hidden />
                </Link>
              </Button>
            </div>
            <p className="mt-8 font-mono text-[11px] tracking-[0.08em] text-mute uppercase tabular">
              {/* The one decode on the page: a machine label, so the headline paints once and stays the LCP. */}
              <HyperText duration={900} delay={200}>{`Kepler ${release.version} · Free during beta · macOS ${release.minMacOS.replace(/\.0$/, '')}+ · Simulation only`}</HyperText>
            </p>
          </div>
          <Trace className="hidden w-full max-w-[520px] justify-self-end lg:block" />
        </div>
      </div>
    </section>
  )
}
