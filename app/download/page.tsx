import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/site/CopyButton'
import { Container, PageHeader, Section, SpecTable } from '@/components/site/primitives'
import { INSTALL_STEPS, QUARANTINE_COMMAND, REQUIREMENTS, UNINSTALL, UNINSTALL_NOTE } from '@/content/facts'
import { facts, formatBytes, formatMB, release } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'Download',
  description: `Kepler ${release.version} for macOS ${release.minMacOS.replace(/\.0$/, '')} or newer, Apple Silicon and Intel. Free during beta. Every file with its SHA-256.`,
  alternates: { canonical: '/download' },
  // Invite-only during Cohort 1: reachable from the invite email, kept out of search results.
  robots: { index: false, follow: false },
}

export default function DownloadPage() {
  const min = release.minMacOS.replace(/\.0$/, '')
  return (
    <>
      <PageHeader title={`Download Kepler ${release.version}`} lede="Two builds of the same version. Pick by chip: Apple menu, About This Mac. Both are unsigned, so macOS asks once." />

      <Section className="pt-0 md:pt-0">
        <Container>
          <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[10px] border border-hairline-strong bg-white/[0.03] px-5 py-3.5 text-[14px] text-body">
            <span className="text-ink">Private Cohort 1 build.</span> Open this page from your invite email.
            <Link href="/apply" className="text-ink underline decoration-hairline-strong underline-offset-4 hover:decoration-ink">Not invited yet? Request beta access</Link>
          </p>
          <ul className="grid gap-3 md:grid-cols-2">
            {release.assets.map((a) => (
              <li key={a.arch} className="flex flex-col rounded-[6px] border border-hairline-strong bg-surface p-6 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-[28px] tracking-[-0.02em]">{a.label}</h2>
                  <span className="font-mono text-[13px] text-mute tabular">{formatMB(a.bytes)}</span>
                </div>
                <Button asChild size="lg" className="mt-8 self-start">
                  <a href={a.url} download>
                    <ArrowDownIcon aria-hidden /> Download {a.file}
                  </a>
                </Button>
                <SpecTable
                  className="mt-8"
                  caption={`${a.label} build details`}
                  rows={[
                    { label: 'Version', value: release.version },
                    { label: 'Size', value: formatBytes(a.bytes) },
                    { label: 'macOS', value: `${min} or newer` },
                    { label: 'Commit', value: <span className="font-mono text-[13px]">{release.commit}</span> },
                  ]}
                />
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-mute uppercase">SHA-256</p>
                    <CopyButton value={a.sha256} label="Copy hash" />
                  </div>
                  <p className="mt-2 break-all font-mono text-[12.5px] leading-relaxed text-charcoal">{a.sha256}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14px] text-mute">
            Check what arrived with <code className="font-mono text-[13px] text-charcoal">shasum -a 256 {release.assets[0].file}</code>. The files are published on{' '}
            <a className="text-body underline decoration-hairline-strong underline-offset-4 hover:text-ink" href={`https://github.com/${release.repo}/releases/tag/${release.tag}`}>GitHub</a>{' '}
            beside a <code className="font-mono text-[13px]">.sha256</code> for each.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] tracking-[-0.02em]">Install</h2>
            <p className="mt-3 text-body">The build is unsigned. That is one extra step the first time.</p>
          </div>
          <div className="lg:col-span-8">
            <ol className="border-t border-hairline">
              {INSTALL_STEPS.map((s, i) => (
                <li key={s} className="grid grid-cols-[2.5rem_1fr] border-b border-hairline py-5">
                  <span className="font-mono text-[13px] text-mute tabular">{i + 1}</span>
                  <span className="text-ink">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-[14px] text-body">
              macOS will say it cannot check Kepler for malicious software, or that the developer cannot be verified. Both are expected for an unsigned beta. To skip the dialog from a terminal:
            </p>
            <div className="mt-3 flex items-center justify-between gap-3 rounded-[6px] border border-hairline-strong bg-void px-4 py-3">
              <code className="overflow-x-auto font-mono text-[13px] text-charcoal">{QUARANTINE_COMMAND}</code>
              <CopyButton value={QUARANTINE_COMMAND} />
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 className="text-[28px] tracking-[-0.02em] lg:col-span-4">What it needs</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {REQUIREMENTS.map((r) => (
              <li key={r.title} className="border-t border-hairline py-5">
                <h3 className="text-[16px]">{r.title}</h3>
                <p className="mt-1.5 text-[14px] text-body">{r.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="uninstall" className="scroll-mt-24 text-[28px] tracking-[-0.02em]">Uninstall</h2>
            <p className="mt-3 text-body">Kepler leaves things in four places. Remove them deliberately.</p>
          </div>
          <div className="lg:col-span-8">
            <SpecTable caption="Where Kepler keeps files" rows={UNINSTALL.map((u) => ({ label: u.what, value: <span className="font-mono text-[13px] text-charcoal">{u.where}</span> }))} />
            <p className="mt-4 text-[14px] text-mute">{UNINSTALL_NOTE}</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 className="text-[28px] tracking-[-0.02em] lg:col-span-4">Versions</h2>
          <div className="lg:col-span-8">
            <p className="text-body">
              {release.version} is the only version so far, built on {new Date(`${facts.builtOn}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} from a clean tree at commit <span className="font-mono text-[14px]">{release.commit}</span>. See the <Link href="/changelog" className="text-ink underline decoration-hairline-strong underline-offset-4">changelog</Link> for what changed.
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

