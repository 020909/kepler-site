import { LIMITS } from '@/content/facts'
import { Container, Section } from '@/components/site/primitives'

/** The trust section, on the one light sheet: the same limits the app shows. */
export function Limits() {
  return (
    <Section id="limits" tone="sheet" className="md:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[30px] leading-[1.12] tracking-[-0.02em] md:text-section">What it does not do yet.</h2>
            <p className="mt-5 text-[16px]">These are limits, not bugs to find later. They are the same list the app shows, and the reason every screen on this page says simulation only.</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {LIMITS.map((l) => (
              <li key={l.title} className="border-t border-sheet-rule py-5">
                <h3 className="text-[16px] font-medium">{l.title}</h3>
                <p className="mt-1.5 text-[14px] leading-relaxed">{l.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  )
}
