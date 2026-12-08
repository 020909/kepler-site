import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Container, PageHeader, Section } from '@/components/site/primitives'
import { ContactForm } from '@/components/site/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Reach the people building Kepler: beta questions, research, careers, press, privacy or security.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" lede="Beta questions, research, careers, press, privacy or security. A person reads every message and replies by email." />
      <Section className="pt-0 md:pt-0">
        <Container className="max-w-3xl">
          {/* The form reads ?topic= from the URL, so it renders inside a Suspense boundary. */}
          <Suspense fallback={<div className="min-h-[480px]" />}>
            <ContactForm kind="contact" />
          </Suspense>
        </Container>
      </Section>
    </>
  )
}
