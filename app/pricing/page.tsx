import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon, CheckIcon } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/site/primitives'
import { ApplyButton } from '@/components/site/ApplyButton'
import { FORMATS, RUNTIMES } from '@/content/facts'
import { release } from '@/lib/releases'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Kepler is free during beta, for individuals and teams. Local-first: your data stays on your Mac, and compute runs on your own machines or free Kaggle quota.',
  alternates: { canonical: '/pricing' },
}

// Every line restates content/facts.ts or kepler-app docs/kepler-for-robotics-teams.md. Nothing is held back
// in the beta, so Teams is the same app plus the team features it already ships.
type Plan = {
  name: string
  price: string
  unit: string
  blurb: string
  lead?: string
  groups: { title: string; items: (string | [string, string])[] }[]
  cta: { href: string; label: string }
  featured?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Individual',
    price: '$0',
    unit: 'during beta',
    blurb: 'The whole app on your Mac. No account, no telemetry.',
    groups: [
      { title: 'Data', items: [`${FORMATS.map((f) => f.name).join(', ')}`, 'Every episode ranked worst first'] },
      { title: 'Evaluate', items: ['openpi, GR00T, LeRobot and Hub checkpoints', 'Paired 95% interval on the same starts', 'Signed results, verified offline'] },
      { title: 'Agent', items: ['Local models through Ollama or LM Studio', 'Four lanes on one question'] },
    ],
    cta: { href: '/download', label: 'Download the beta' },
    featured: true,
  },
  {
    name: 'Team',
    price: '$0',
    unit: 'during beta',
    blurb: 'The same app, wired into how your team ships.',
    lead: 'Everything in Individual, and:',
    groups: [
      { title: 'Ship', items: ['CI gate that fails only on a real regression', 'MCP server for Claude Code and Cursor'] },
      { title: 'Share', items: ['Results shared through a folder you already sync', 'Teammates compare on the same starts'] },
      { title: 'Control', items: ['Organisation policy: models, providers, who may arm hardware'] },
    ],
    cta: { href: '/contact', label: 'Talk to us' },
  },
  {
    name: 'Compute',
    price: 'Yours',
    unit: 'not ours',
    blurb: 'Kepler has no servers. Jobs run where you choose.',
    groups: [{ title: 'Where jobs run', items: RUNTIMES.map((r) => [r.name, r.detail] as [string, string]) }],
    cta: { href: '/docs', label: 'How jobs run' },
  },
]

const FAQ = [
  { q: 'What is free?', a: 'All of Kepler, for as long as the beta runs. There is no paid tier and no feature held back.' },
  { q: 'Will it cost money later?', a: 'Nothing about pricing after the beta is decided. We will tell you before anything changes.' },
  { q: 'Who pays for compute?', a: 'You do, on your own machines or your own free Kaggle account. Training runs on Kaggle against your quota: 30 GPU hours a week, 12 hour sessions. Training over SSH or Slurm is not built yet.' },
  { q: 'Do I need an account?', a: 'No. No account is needed to open a project or a dataset.' },
  { q: 'Where does my data go?', a: 'Nowhere unless you send it. A model test or dataset fetch sends only what its chosen service needs: Hugging Face, your Kaggle account, or a host you name. There is no telemetry.' },
  { q: 'Is there a Linux or Windows build?', a: 'Linux, yes: Kepler runs on Linux x64 (Ubuntu 22.04 or newer) as a .deb or an AppImage, and on macOS 13 or newer on Apple Silicon and Intel. There is no Windows build.' },
]

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <div className={cn('flex flex-col rounded-[20px] p-7 transition-colors duration-200', plan.featured ? 'bg-[#141418] ring-1 ring-white/[0.14]' : 'bg-[#0e0e11] ring-1 ring-white/[0.06] hover:ring-white/[0.1]')}>
      <p className="text-[17px] font-medium text-ink">{plan.name}</p>
      <p className="mt-1.5 min-h-[44px] text-[14px] leading-snug text-mute">{plan.blurb}</p>
      <p className="mt-6 flex items-baseline gap-2">
        <span className="text-[44px] leading-none font-medium tracking-[-0.03em] text-ink tabular">{plan.price}</span>
        <span className="text-[14px] text-mute">{plan.unit}</span>
      </p>
      <div className="mt-6">
        <Button asChild variant={plan.featured ? 'default' : 'outline'} size="lg" className="w-full">
          <Link href={plan.cta.href}>{plan.cta.label}</Link>
        </Button>
      </div>
      <div className="mt-8 border-t border-white/[0.06] pt-6">
        {plan.lead && <p className="mb-5 text-[13.5px] text-body">{plan.lead}</p>}
        <div className="flex flex-col gap-6">
          {plan.groups.map((g) => (
            <div key={g.title}>
              <p className="text-[12.5px] text-mute">{g.title}</p>
              <ul className="mt-3 flex flex-col gap-2.5">
                {g.items.map((i) => (
                  <li key={typeof i === 'string' ? i : i[0]} className="flex gap-2.5 text-[14px] leading-snug text-body">
                    <CheckIcon aria-hidden className="mt-[3px] size-3.5 shrink-0 text-mute" strokeWidth={2} />
                    {typeof i === 'string' ? i : <span><span className="text-ink">{i[0]}</span><span className="mt-0.5 block text-mute">{i[1]}</span></span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function PricingPage() {
  return (
    <>
      <section className="bg-void pb-14 pt-36 md:pt-44">
        <Container className="text-center">
          <h1 className="display mx-auto max-w-[14ch] text-[44px] text-ink md:text-[80px]">Free during beta</h1>
          <p className="mx-auto mt-6 max-w-[520px] text-[18px] leading-relaxed text-body">For individuals and teams. Your data stays on your Mac, and compute runs on machines you already have.</p>
        </Container>
      </section>

      <section className="bg-void pb-24 md:pb-32">
        <Container>
          <div className="mx-auto grid max-w-[1180px] gap-4 md:grid-cols-3">
            {PLANS.map((p) => <PlanCard key={p.name} plan={p} />)}
          </div>
          <p className="mx-auto mt-6 max-w-[1180px] text-[13px] text-mute">Kepler {release.version} · macOS {release.minMacOS.replace(/\.0$/, '')} or newer, Apple Silicon and Intel · Linux x64, Ubuntu 22.04 or newer</p>
        </Container>
      </section>

      <section className="border-t border-hairline bg-void py-24 md:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="display text-[34px] text-ink md:text-[48px]">Questions</h2>
            <Link href="/contact" className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">
              Ask us anything else <ArrowRightIcon aria-hidden className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <Accordion type="single" collapsible className="border-t border-hairline lg:col-span-8">
            {FAQ.map((f) => (
              <AccordionItem key={f.q} value={f.q} className="border-b border-hairline">
                <AccordionTrigger className="py-6 text-[17px] text-ink hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="pb-6 text-[15.5px] leading-relaxed text-body">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Container>
      </section>

      <section className="border-t border-hairline bg-void py-28 md:py-36">
        <Container className="text-center">
          <h2 className="display mx-auto max-w-[16ch] text-[40px] text-ink md:text-[64px]">Start free, on your Mac</h2>
          <div className="mt-10 flex justify-center">
            <ApplyButton />
          </div>
        </Container>
      </section>
    </>
  )
}
