import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms for using the Kepler beta and kyroslabs.tech.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms" lede="The terms for using the Kepler beta and this website." updated="7 December 2026">
      <h2>The beta</h2>
      <p>Kepler is a beta. Kyros Labs grants you a free, non-exclusive, non-transferable licence to install and use it for your own work, research and evaluation while the beta runs. You may not resell it, redistribute modified copies, or remove its notices.</p>

      <h2>What it is and is not</h2>
      <p>Kepler runs simulation only. It does not drive a robot, and nothing it reports is a claim about a machine in a room. Results labelled <em>Unverified setup</em> have not been matched against a published number. The builds are not signed and do not update themselves.</p>

      <h2>No warranty</h2>
      <p>Kepler and this site are provided as they are, without warranty of any kind, express or implied, including fitness for a particular purpose. To the extent the law allows, Kyros Labs is not liable for any loss arising from using them, including lost data, compute spent or decisions made on a result.</p>

      <h2>Your data and services</h2>
      <p>Your projects and datasets are yours and stay on your Mac unless you send them. Jobs you run on Kaggle, Hugging Face, your own machines or a host you name are governed by those services’ own terms, and their quotas and costs are yours.</p>

      <h2>Acceptable use</h2>
      <p>Do not use Kepler or this site to break the law, to attack or overload other systems, or to misrepresent a result as verified when Kepler says it is not.</p>

      <h2>Changes</h2>
      <p>We may change these terms as the beta develops and will date every change on this page. Pricing after the beta is not decided; we will tell you before anything changes.</p>

      <h2>Contact</h2>
      <p>Questions about these terms go through the <Link href="/contact?topic=other">contact form</Link>.</p>
    </LegalPage>
  )
}
