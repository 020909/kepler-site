import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Container, PageHeader, Section } from '@/components/site/primitives'
import { ContactForm } from '@/components/site/ContactForm'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Work on Kepler at Kyros Labs: a founding engineer and a robotics / ML engineer.',
  alternates: { canonical: '/careers' },
}

const ROLES = [
  { slug: 'founding-engineer', title: 'Founding Engineer', body: 'You build fast and care about quality. Comfortable with TypeScript, Python, or both. Robotics background a plus, not required.' },
  { slug: 'robotics-ml-engineer', title: 'Robotics / ML Engineer', body: "You've trained policies. You know LeRobot, ROS 2, or Isaac Lab. You have opinions about what a good training loop looks like." },
]

const HOW = [
  { title: 'Claims are tested', body: 'A statement the product makes has a test behind it. The release gate on 7 December 2026 ran 3,657 tests.' },
  { title: 'Limits are written down', body: 'What the product does not do is a list the app shows and this site prints, kept in the repository beside the code.' },
  { title: 'Real data, real runs', body: 'Formats are measured on real public datasets and model tests run on real checkpoints, labelled unverified until they match a published number.' },
]

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Work on Kepler." lede="Build the instrument robot-learning engineers use to decide which model ships." />
      <Section className="pt-0 md:pt-0">
        <Container>
          <ul className="border-t border-hairline">
            {ROLES.map((r) => (
              <li key={r.slug} id={r.slug} className="grid gap-4 border-b border-hairline py-8 md:grid-cols-12">
                <h2 className="text-[22px] tracking-[-0.015em] md:col-span-4">{r.title}</h2>
                <p className="text-body md:col-span-6">{r.body}</p>
                <a href={`#apply`} className="text-[14px] text-ink underline decoration-hairline-strong underline-offset-4 md:col-span-2 md:text-right">Apply</a>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 className="text-[28px] tracking-[-0.02em] lg:col-span-4">How we work</h2>
          <ul className="grid gap-x-10 sm:grid-cols-3 lg:col-span-8">
            {HOW.map((h) => (
              <li key={h.title} className="border-t border-hairline py-6">
                <h3 className="text-[16px]">{h.title}</h3>
                <p className="mt-2 text-[14px] text-body">{h.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section tone="void">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] tracking-[-0.02em]">We are early.</h2>
            <p className="mt-4 text-body">There is no outside funding and no team yet. Whoever joins first shapes the product and how the company works, and should expect the rough edges that come with that. These are not job postings: tell us what you have built. No résumé needed.</p>
          </div>
          <div id="apply" className="scroll-mt-28 lg:col-span-8">
            <Suspense fallback={<div className="min-h-[480px]" />}>
              <ContactForm kind="careers" roles={ROLES.map(({ slug, title }) => ({ slug, title }))} />
            </Suspense>
          </div>
        </Container>
      </Section>
    </>
  )
}
