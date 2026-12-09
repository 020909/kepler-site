import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal/LegalPage'
import { HARDENING } from '@/content/facts'
import { release } from '@/lib/releases'

export const metadata: Metadata = {
  title: 'Security',
  description: 'How to report a security issue in Kepler or kyroslabs.tech, and how the app is hardened.',
  alternates: { canonical: '/security' },
}

export default function SecurityPage() {
  return (
    <LegalPage title="Security" lede="How to report an issue, and how Kepler limits what it can do on your Mac." updated="7 December 2026">
      <h2>Report an issue</h2>
      <p>Use the <Link href="/contact?topic=security">contact form</Link> with the topic Security. Describe what you found, how to reproduce it, and the Kepler version you run. Please give us a chance to fix it before telling anyone else; we will reply, keep you updated, and credit you if you want.</p>

      <h2>How the app is hardened</h2>
      <ul>
        {HARDENING.map((h) => <li key={h}>{h}</li>)}
      </ul>
      <p>Kepler has no servers of its own and no telemetry. Credentials you add, such as a Kaggle key, are kept in your macOS login keychain, or on Linux in ~/.kepler/keychain.json, a file only you can read.</p>

      <h2>Checking a download</h2>
      <p>Every dmg is published with its SHA-256. The values for {release.version} are on the <Link href="/download">download page</Link> and beside each file on GitHub. The builds are not code-signed yet, so the hash is how you check that what arrived is what was published.</p>

      <h2>Checking a result</h2>
      <p>A signed Kepler bundle verifies offline with <code>kepler-verify</code>. It proves the files are intact and attributes them to whoever held the key; it does not prove the physics is right or the run was fair. See <Link href="/docs/claims">what a signature proves</Link>.</p>
    </LegalPage>
  )
}
