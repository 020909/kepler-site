import type { Metadata } from 'next'
import Link from 'next/link'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Container, PageHeader, Section } from '@/components/site/primitives'
import { DownloadButton } from '@/components/site/DownloadButton'
import { MagicCard } from '@/components/ui/magic-card'
import { CheckIcon } from 'lucide-react'
import { release } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Kepler is free during beta. Local-first: your data stays on your Mac unless you send it.',
  alternates: { canonical: '/pricing' },
}

const INCLUDED = [
  'Every station: Data, Evaluate, Train, Replay, Code, Agent',
  'All data formats: LeRobot, ROS 2 MCAP, HDF5, RLDS, Zarr',
  'Signed results and the offline verifier',
  'The MCP server and the CI gate',
]

const FAQ = [
  { q: 'What is free?', a: 'All of Kepler, for as long as the beta runs. There is no paid tier and no feature held back.' },
  { q: 'Will it cost money later?', a: 'Nothing about pricing after the beta is decided. We will tell you before anything changes.' },
  { q: 'Who pays for compute?', a: 'Kepler has no servers of its own. Model tests run on your machine, your GPU box over SSH, your Slurm cluster or your own free Kaggle account. Training runs on your Kaggle account against your own quota: 30 GPU hours a week, 12 hour sessions.' },
  { q: 'Do I need an account?', a: 'No. No account is needed to open a project or a dataset.' },
  { q: 'Where does my data go?', a: 'Nowhere unless you send it. A model test or dataset fetch sends only what its chosen service needs: Hugging Face, your Kaggle account, or a host you name. There is no telemetry.' },
]

export default function PricingPage() {
  return (
    <>
      <PageHeader title="Free during beta." lede="Local-first: your data never leaves the Mac unless you send it." />
      <Section className="pt-0 md:pt-0">
        <Container className="grid gap-10 lg:grid-cols-12">
          <MagicCard className="rounded-[20px] lg:col-span-5" gradientSize={320} gradientColor="rgba(255,255,255,0.06)" gradientFrom="rgba(245,245,247,0.55)" gradientTo="rgba(59,130,246,0.35)">
            <div className="bg-linear-to-b from-white/[0.035] to-transparent p-8 md:p-10">
              <div className="flex items-center justify-between">
                <p className="text-[15px] font-medium text-ink">Kepler</p>
                <span className="rounded-full border border-hairline-strong px-2.5 py-0.5 font-mono text-[11px] tracking-[0.06em] text-body uppercase">v{release.version}</span>
              </div>
              <p className="mt-8 flex items-baseline gap-2">
                <span className="display text-[72px] leading-none text-ink">$0</span>
                <span className="text-[15px] text-mute">during the beta</span>
              </p>
              <DownloadButton assets={release.assets} className="mt-8 w-full" />
              <p className="mt-8 text-[12.5px] font-medium tracking-[0.06em] text-mute uppercase">Everything included</p>
              <ul className="mt-4 space-y-3.5">
                {INCLUDED.map((i) => (
                  <li key={i} className="flex items-start gap-3 text-[15px] text-body">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/[0.06]"><CheckIcon aria-hidden className="size-3 text-ink" strokeWidth={2.5} /></span>
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-10 border-t border-hairline pt-5 text-[13px] text-mute">macOS {release.minMacOS.replace(/\.0$/, '')} or newer · Apple Silicon and Intel · no account</p>
            </div>
          </MagicCard>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="display text-[30px] text-ink md:text-[40px]">Questions</h2>
            <Accordion type="single" collapsible className="mt-6 border-t border-hairline">
              {FAQ.map((f) => (
                <AccordionItem key={f.q} value={f.q} className="border-b border-hairline">
                  <AccordionTrigger className="py-5 text-[16px] text-ink hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="pb-5 text-[15px] text-body">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <p className="mt-8 text-[14px] text-mute">Something not covered here? <Link href="/contact" className="text-body underline decoration-hairline-strong underline-offset-4 hover:text-ink">Ask us</Link>.</p>
          </div>
        </Container>
      </Section>
    </>
  )
}
