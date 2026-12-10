import type { Metadata } from 'next'
import { Container } from '@/components/site/primitives'
import { ApplyForm } from '@/components/site/ApplyForm'

export const metadata: Metadata = {
  title: 'Get the Kepler beta',
  description: 'Download the free Kepler beta for macOS (Apple Silicon or Intel) and Linux x64 (Ubuntu 22.04 or newer). Enter your email and the download appears right away.',
  alternates: { canonical: '/apply' },
}

const STEPS = [
  { n: '01', title: 'Email and machine', body: 'Ten seconds. Everything else on the form is optional.' },
  { n: '02', title: 'Download', body: 'The installer for your machine appears on this page right away. Free during the beta.' },
  { n: '03', title: 'Test and tell us', body: 'Point it at your own dataset. Reply to our email with what it found, or what broke.' },
]

export default function ApplyPage() {
  return (
    <section className="bg-void pb-24 pt-36 md:pb-32 md:pt-44">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h1 className="display max-w-[12ch] text-[44px] text-ink md:text-[72px]">Get the Kepler beta</h1>
          <p className="mt-6 max-w-[440px] text-[18px] leading-relaxed text-body">macOS on Apple Silicon or Intel, and Linux x64 on Ubuntu 22.04 or newer. Windows is not built yet.</p>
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
