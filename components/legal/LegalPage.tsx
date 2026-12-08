import { Container, PageHeader, Section } from '@/components/site/primitives'

export function LegalPage({ title, lede, updated, children }: { title: string; lede: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title} lede={lede}>
        <p className="mt-6 font-mono text-[12px] text-mute tabular">Last updated {updated}</p>
      </PageHeader>
      <Section className="pt-0 md:pt-0">
        <Container>
          <div className="prose-doc max-w-[72ch] text-[16px]">{children}</div>
        </Container>
      </Section>
    </>
  )
}
