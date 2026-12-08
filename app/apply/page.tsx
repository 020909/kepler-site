import type { Metadata } from 'next'
import { Container } from '@/components/site/primitives'
import { ApplyForm } from '@/components/site/ApplyForm'

export const metadata: Metadata = {
  title: 'Request beta access',
  description: 'Apply for the Kepler Cohort 1 private beta: macOS on Apple Silicon or Intel. Linux applicants are noted for Cohort 2.',
  alternates: { canonical: '/apply' },
}

const STEPS = [
  { n: '01', title: 'Apply', body: 'Two minutes: your machine, your stack, and what you will test first.' },
  { n: '02', title: 'Get your link', body: 'We onboard Cohort 1 in small batches and email a private download link when your slot opens.' },
  { n: '03', title: 'Test and tell us', body: 'Open your own dataset or model. Reply to the email with what broke.' },
]

export default function ApplyPage() {
  return (
    <section className="bg-void pb-24 pt-36 md:pb-32 md:pt-44">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="display max-w-[12ch] text-[44px] text-ink md:text-[72px]">Request beta access</h1>
          <p className="mt-6 max-w-[440px] text-[18px] leading-relaxed text-body">Cohort 1 is macOS, on Apple Silicon or Intel. Ubuntu and Linux come in Cohort 2; apply now and we will tell you when it opens.</p>
          <ol className="mt-12 flex flex-col gap-6">
            {STEPS.map((s) => (
              <li key={s.n} className="grid grid-cols-[44px_1fr] border-t border-hairline pt-5">
                <span className="font-mono text-[13px] text-mute">{s.n}</span>
                <span>
                  <span className="block text-[16px] font-medium text-ink">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-mute">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7">
          <ApplyForm />
        </div>
      </Container>
    </section>
  )
}
