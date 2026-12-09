import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRightIcon } from 'lucide-react'
import { Container, PageHeader, Section, SpecTable } from '@/components/site/primitives'
import { Button } from '@/components/ui/button'
import { release } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'Company',
  description: 'Kyros Labs builds Kepler, a desktop app for macOS and Linux that tests physical AI fairly and proves what changed.',
  alternates: { canonical: '/company' },
}

const PRINCIPLES = [
  { title: 'Say exactly what is true.', body: 'A verdict is computed from the interval, not chosen. When the interval crosses zero the app says no clear difference yet, and a setup nobody has matched against a published number is labelled unverified.' },
  { title: 'Print the limit next to the claim.', body: 'Every screen that comes from simulation says simulation only. The limits the app shows are the limits this site shows.' },
  { title: 'Make the result checkable.', body: 'A finished comparison writes a signed bundle that verifies on a machine that has never had Kepler and has no network.' },
  { title: 'Keep the data where it is.', body: 'Kepler reads datasets in place and has no servers of its own. Nothing leaves the machine unless you send it.' },
]

export default function CompanyPage() {
  return (
    <>
      <PageHeader title="Kyros Labs builds the instrument for robot learning." lede="Kepler, our first product, is a desktop app for macOS and Linux that tests physical AI fairly, catches the bad episodes in a dataset, and proves what changed." />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 id="why" className="scroll-mt-24 text-[28px] leading-tight tracking-[-0.02em] lg:col-span-4">Why it exists</h2>
          <div className="space-y-5 text-[17px] leading-relaxed text-body lg:col-span-8 lg:max-w-[68ch]">
            <p>
              Software engineers live in one editor. Engineers building physical systems do not have their equivalent. The work is spread across an editor, a simulator, a data pipeline, a training script and a viewer, and none of those tools knows what the others are doing. The engineer is the integration layer.
            </p>
            <p>
              The most expensive part of that seam is measurement. A checkpoint looks better on one run and worse on the next. A dataset hides the episode where the robot sat idle for four seconds. A result travels to a colleague as a screenshot nobody can check.
            </p>
            <p>
              Kepler starts there. It reads the data a lab already records, tests the models it already serves, and says whether a change made the robot better: with an honest range, on the same episodes, and with a record anyone can check. It is not a replacement for MuJoCo, Isaac or ROS 2. It is the layer that measures what they produce.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="void">
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 id="how" className="scroll-mt-24 text-[28px] leading-tight tracking-[-0.02em] lg:col-span-4">How we build it</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {PRINCIPLES.map((p) => (
              <li key={p.title} className="border-t border-hairline py-6">
                <h3 className="text-[17px]">{p.title}</h3>
                <p className="mt-2 text-[15px] text-body">{p.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 className="text-[28px] leading-tight tracking-[-0.02em] lg:col-span-4">At a glance</h2>
          <div className="lg:col-span-8">
            <SpecTable
              caption="Kyros Labs at a glance"
              rows={[
                { label: 'Company', value: 'Kyros Labs' },
                { label: 'Product', value: `Kepler ${release.version}` },
                { label: 'Platform', value: 'macOS (Apple Silicon and Intel), Linux x64 (Ubuntu 22.04+)' },
                { label: 'Price', value: 'Free during beta' },
                { label: 'Stage', value: 'Beta, simulation only' },
              ]}
            />
            <p className="mt-8 text-[14px] text-mute">
              The robots on this site are sampled from{' '}
              <a href="https://github.com/google-deepmind/mujoco_menagerie" className="text-body underline decoration-hairline-strong underline-offset-4 hover:text-ink">MuJoCo Menagerie</a>
              : the Franka Emika Panda (Apache-2.0), the Bitcraze Crazyflie 2 (MIT) and the Unitree G1 (BSD-3-Clause), the same copies Kepler uses for its conformance tests. Full notices are in the{' '}
              <a href="/media/CREDITS.md" className="text-body underline decoration-hairline-strong underline-offset-4 hover:text-ink">media credits</a>.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="void">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-[28px] leading-tight tracking-[-0.02em]">Talk to us.</h2>
            <p className="mt-3 max-w-md text-body">Beta questions, research, press or a role: the contact form reaches the people building Kepler.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/contact">Contact</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/careers">Careers <ArrowRightIcon aria-hidden /></Link></Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
