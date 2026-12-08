import type { Metadata } from 'next'
import Link from 'next/link'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Container, PageHeader, Section } from '@/components/site/primitives'
import { DownloadButton } from '@/components/site/DownloadButton'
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
  'Apple Silicon and Intel builds',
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
          <div className="rounded-[6px] border border-hairline-strong bg-surface p-8 lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.08em] text-mute uppercase">Kepler {release.version}</p>
            <p className="mt-6 text-[56px] leading-none tracking-[-0.04em] text-ink">$0</p>
            <p className="mt-2 text-body">During the beta.</p>
            <ul className="mt-8 space-y-3 border-t border-hairline pt-6">
              {INCLUDED.map((i) => <li key={i} className="text-[15px] text-body">{i}</li>)}
            </ul>
            <DownloadButton assets={release.assets} className="mt-10" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="text-[28px] tracking-[-0.02em]">Questions</h2>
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
