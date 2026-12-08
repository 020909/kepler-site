import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { HeroRobot } from '@/components/hero/HeroRobot'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-void">
      <HeroRobot fixed="panda" failing className="absolute inset-0 -z-10 opacity-70 md:left-[40%]" />
      <div className="mx-auto w-full max-w-bleed px-5 pb-16 md:px-10 md:pb-24">
        <h1 className=" max-w-xl text-[40px] leading-[1.05] tracking-[-0.03em] md:text-hero">This page isn’t in the dataset.</h1>
        <p className="mt-5 max-w-md text-lede text-body">The link points at a page this site does not have. Everything that is here starts from the home page.</p>
        <p className="mt-4 font-mono text-[12px] tracking-[0.08em] text-mute uppercase tabular">Error 404 · grasp missed</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg"><Link href="/">Back to home</Link></Button>
          <Button asChild size="lg" variant="outline"><Link href="/docs">Read the docs <ArrowRightIcon aria-hidden /></Link></Button>
        </div>
      </div>
    </section>
  )
}
