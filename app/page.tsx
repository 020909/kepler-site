import { release } from '@/lib/releases'
import { SITE_URL } from '@/lib/site'
import { Hero } from '@/components/home/Hero'
import { Reads } from '@/components/home/Reads'
import { Demo } from '@/components/home/Demo'
import { Models } from '@/components/home/Models'
import { Lanes } from '@/components/home/Lanes'
import { Verdict } from '@/components/home/Verdict'
import { Integrations } from '@/components/home/Integrations'
import { Limits } from '@/components/home/Limits'
import { Close } from '@/components/home/Close'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Kepler',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: `macOS ${release.minMacOS.replace(/\.0$/, '')} or newer, Linux x64 (Ubuntu 22.04 or newer)`,
  softwareVersion: release.version,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free during beta' },
  description: 'A desktop app for physical AI on macOS and Linux: test robot policies fairly, catch the bad episodes in a dataset, and prove what changed.',
  url: SITE_URL,
  publisher: { '@type': 'Organization', name: 'Kyros Labs', url: SITE_URL },
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <Hero />
      <Reads />
      <Demo />
      <Models />
      <Lanes />
      <Verdict />
      <Integrations />
      <Limits />
      <Close />
    </>
  )
}
