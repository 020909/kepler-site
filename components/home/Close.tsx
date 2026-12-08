import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DownloadButton } from '@/components/site/DownloadButton'
import { release } from '@/lib/releases'

export function Close() {
  return (
    <section className="relative overflow-hidden bg-void py-28 md:py-40">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/media/robots/g1.png" alt="" aria-hidden loading="lazy" className="pointer-events-none absolute -right-24 top-1/2 h-[120%] -translate-y-1/2 opacity-30 mix-blend-screen md:right-[6%]" />
      <div className="relative mx-auto max-w-content px-5 md:px-10">
        <h2 className="max-w-xl text-[40px] leading-[1.05] tracking-[-0.03em] md:text-hero">Built for the robot in the room.</h2>
        <p className="mt-5 max-w-md text-lede text-body">Free during beta. Your data stays on your Mac unless you send it.</p>
        <div className="mt-10 flex flex-wrap items-start gap-3">
          <DownloadButton assets={release.assets} />
          <Button asChild variant="outline" size="lg">
            <Link href="/docs">Read the docs <ArrowRightIcon aria-hidden /></Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
