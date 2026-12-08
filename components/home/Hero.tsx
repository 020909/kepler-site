import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DownloadButton } from '@/components/site/DownloadButton'
import { BackgroundVideo } from '@/components/site/BackgroundVideo'
import { release } from '@/lib/releases'

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-void">
      <BackgroundVideo name="panda" label="A Franka Panda arm, rendered in MuJoCo, picks up a cube and turns" className="-z-20 md:left-[18%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-r from-void via-void/70 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-void to-transparent" />

      <div className="mx-auto flex w-full max-w-bleed flex-1 flex-col justify-end px-5 pb-16 pt-28 md:px-10 md:pb-24">
        <h1 className="max-w-[760px] text-[40px] font-medium leading-[1.04] tracking-[-0.035em] sm:text-[52px] md:text-[64px]">
          Test robot models fairly. <span className="text-mute">Catch the bad episodes. Prove what changed.</span>
        </h1>
        <p className="mt-6 max-w-[440px] text-[17px] leading-relaxed text-body">
          A Mac app for robot learning. Free during beta.
        </p>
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
