import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDownIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/site/CopyButton'
import { Container, PageHeader, Section, SpecTable } from '@/components/site/primitives'
import { IN_THE_APP, INSTALL_STEPS, LINUX_PYTHON, LIMITS, QUARANTINE_COMMAND, REQUIREMENTS, UNINSTALL, UNINSTALL_LINUX, UNINSTALL_NOTE, appImageCommand, debCommand } from '@/content/facts'
import { facts, formatBytes, formatMB, linuxAsset, release } from '@/lib/releases'
import type { ReactNode } from 'react'

const LINUX_LIMIT = LIMITS.find((l) => l.title.startsWith('macOS and Linux'))!

function Command({ value }: { value: string }) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 rounded-[6px] border border-hairline-strong bg-void px-4 py-3">
      <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-charcoal">{value}</code>
      <CopyButton value={value} />
    </div>
  )
}

function FileCard({ title, file, url, bytes, sha256, rows, children }: { title: string; file: string; url: string; bytes: number; sha256: string; rows: { label: string; value: ReactNode }[]; children?: ReactNode }) {
  return (
    <li className="flex min-w-0 flex-col rounded-[6px] border border-hairline-strong bg-surface p-6 md:p-8">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-[28px] tracking-[-0.02em]">{title}</h3>
        <span className="font-mono text-[13px] text-mute tabular">{formatMB(bytes)}</span>
      </div>
      <Button asChild size="lg" className="mt-8 min-w-0 max-w-full self-start">
        <a href={url} download>
          <ArrowDownIcon aria-hidden /> <span className="truncate">Download {file}</span>
        </a>
      </Button>
      {children && <div className="mt-6">{children}</div>}
      <SpecTable className="mt-8" caption={`${title} build details`} rows={[{ label: 'Version', value: release.version }, { label: 'Size', value: formatBytes(bytes) }, ...rows, { label: 'Commit', value: <span className="font-mono text-[13px]">{release.commit}</span> }]} />
      <div className="mt-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-mute uppercase">SHA-256</p>
          <CopyButton value={sha256} label="Copy hash" />
        </div>
        <p className="mt-2 break-all font-mono text-[12.5px] leading-relaxed text-charcoal">{sha256}</p>
      </div>
    </li>
  )
}

export const metadata: Metadata = {
  title: 'Download',
  description: `Kepler ${release.version} for macOS ${release.minMacOS.replace(/\.0$/, '')} or newer (Apple Silicon and Intel) and Linux x64 (Ubuntu 22.04 or newer). Free during beta. Every file with its SHA-256.`,
  alternates: { canonical: '/download' },
  // Linked from /apply after an email, and from the beta email; kept out of search results so /apply is the way in.
  robots: { index: false, follow: false },
}

export default function DownloadPage() {
  const min = release.minMacOS.replace(/\.0$/, '')
  const deb = linuxAsset('deb')
  const appimage = linuxAsset('appimage')
  return (
    <>
      <PageHeader title={`Download Kepler ${release.version}`} lede="Four files of the same version: two for macOS, two for Linux x64. All are unsigned betas that run simulation only." />

      <Section className="pt-0 md:pt-0">
        <Container>
          <p className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[10px] border border-hairline-strong bg-white/[0.03] px-5 py-3.5 text-[14px] text-body">
            <span className="text-ink">Free beta.</span> Unsigned builds that run simulation only.
            <Link href="/apply" className="text-ink underline decoration-hairline-strong underline-offset-4 hover:decoration-ink">Tell us your email so we can ask how it went</Link>
          </p>
          <h2 id="macos" className="mt-12 scroll-mt-24 text-[20px] tracking-[-0.01em]">macOS</h2>
          <p className="mt-1.5 text-[14px] text-mute">Pick by chip: Apple menu, About This Mac. Both are unsigned, so macOS asks once.</p>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {release.assets.map((a) => (
              <FileCard key={a.arch} title={a.label} file={a.file} url={a.url} bytes={a.bytes} sha256={a.sha256} rows={[{ label: 'macOS', value: `${min} or newer` }, { label: 'Python for physics', value: release.python[a.arch === 'arm64' ? 'darwin-arm64' : 'darwin-x64'] }]} />
            ))}
          </ul>

          <h2 id="linux" className="mt-14 scroll-mt-24 text-[20px] tracking-[-0.01em]">Linux x64</h2>
          <p className="mt-1.5 text-[14px] text-mute">Ubuntu 22.04 or newer. Take the .deb on Ubuntu or Debian; the AppImage runs without installing.</p>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            <FileCard title={deb.label} file={deb.file} url={deb.url} bytes={deb.bytes} sha256={deb.sha256} rows={[{ label: 'Linux', value: `x64, ${deb.minOS} or newer` }, { label: 'Python for physics', value: release.python['linux-x64'] }]}>
              <p className="mb-2 text-[13px] text-mute">Install from the folder you downloaded to:</p>
              <Command value={debCommand(deb.file)} />
            </FileCard>
            <FileCard title={appimage.label} file={appimage.file} url={appimage.url} bytes={appimage.bytes} sha256={appimage.sha256} rows={[{ label: 'Linux', value: `x64, ${appimage.minOS} or newer` }, { label: 'Python for physics', value: release.python['linux-x64'] }]}>
              <p className="mb-2 text-[13px] text-mute">Make it executable, then run it:</p>
              <Command value={appImageCommand(appimage.file)} />
            </FileCard>
          </ul>
          <p className="mt-4 rounded-[6px] border border-hairline px-5 py-3.5 text-[14px] text-body">
            <span className="text-ink">Linux is new in this beta.</span> {LINUX_LIMIT.body.replace(/ There is no Windows build\.$/, '')}
          </p>
          <p className="mt-6 text-[14px] text-mute">
            Check what arrived with <code className="font-mono text-[13px] text-charcoal">shasum -a 256 {release.assets[0].file}</code> on a Mac or <code className="font-mono text-[13px] text-charcoal">sha256sum {deb.file}</code> on Linux. The files are published on{' '}
            <a className="text-body underline decoration-hairline-strong underline-offset-4 hover:text-ink" href={`https://github.com/${release.repo}/releases/tag/${release.tag}`}>GitHub</a>{' '}
            beside a <code className="font-mono text-[13px]">.sha256</code> for each.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[28px] tracking-[-0.02em]">Install</h2>
            <p className="mt-3 text-body">The builds are unsigned. On a Mac that is one extra step the first time.</p>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <h3 className="mb-3 text-[16px] text-ink">macOS</h3>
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
            <div className="mt-3"><Command value={QUARANTINE_COMMAND} /></div>

            <h3 className="mb-3 mt-12 text-[16px] text-ink">Linux</h3>
            <ol className="border-t border-hairline">
              {[
                <>Ubuntu or Debian: <code className="font-mono text-[13px] text-charcoal">{debCommand(deb.file)}</code>. Remove it later with <code className="font-mono text-[13px] text-charcoal">sudo apt remove kepler</code>.</>,
                <>Any other x64 distribution: <code className="font-mono text-[13px] text-charcoal">chmod +x</code> the AppImage and run it.</>,
                <>Physics needs Python {release.python['linux-x64']} with venv. Install it once:</>,
              ].map((s, i) => (
                <li key={i} className="grid grid-cols-[2.5rem_1fr] border-b border-hairline py-5">
                  <span className="font-mono text-[13px] text-mute tabular">{i + 1}</span>
                  <span className="text-ink">{s}</span>
                </li>
              ))}
            </ol>
            <ul className="mt-4 grid gap-3">
              {LINUX_PYTHON.map((p) => (
                <li key={p.os} className="min-w-0">
                  <p className="mb-1.5 text-[13px] text-mute">{p.os}</p>
                  <Command value={p.command} />
                </li>
              ))}
            </ul>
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
          <h2 className="text-[28px] tracking-[-0.02em] lg:col-span-4">In the app</h2>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
            {IN_THE_APP.map((r) => (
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
          <div className="min-w-0 lg:col-span-8">
            <h3 className="mb-3 text-[16px] text-ink">macOS</h3>
            <SpecTable caption="Where Kepler keeps files on macOS" rows={UNINSTALL.map((u) => ({ label: u.what, value: <span className="font-mono text-[13px] text-charcoal">{u.where}</span> }))} />
            <h3 className="mb-3 mt-10 text-[16px] text-ink">Linux</h3>
            <SpecTable caption="Where Kepler keeps files on Linux" rows={UNINSTALL_LINUX.map((u) => ({ label: u.what, value: <span className="font-mono text-[13px] text-charcoal">{u.where}</span> }))} />
            <p className="mt-4 text-[14px] text-mute">{UNINSTALL_NOTE}</p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-12">
          <h2 className="text-[28px] tracking-[-0.02em] lg:col-span-4">Versions</h2>
          <div className="min-w-0 lg:col-span-8">
            <p className="text-body">
              {release.version} is the current version, built on {new Date(`${facts.builtOn}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })} from a clean tree at commit <span className="font-mono text-[14px]">{release.commit}</span>. See the <Link href="/changelog" className="text-ink underline decoration-hairline-strong underline-offset-4">changelog</Link> for what changed.
            </p>
          </div>
        </Container>
      </Section>
    </>
  )
}

