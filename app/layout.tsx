import type { Metadata } from 'next'
import { Archivo } from 'next/font/google'
import './globals.css'
import SiteHeader from '@/components/SiteHeader'
import Footer from '@/components/Footer'
import { SonarGrid } from '@/components/ui/sonar-grid'

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Kepler: The IDE for Physical AI',
  description: 'The IDE for physical AI. One environment for the whole loop: record demonstrations, train policies, evaluate on real rollouts, and deploy, with every result attached to the machine that produced it.',
  openGraph: {
    title: 'Kepler: The IDE for Physical AI',
    description: 'The IDE for physical AI. One environment for the whole loop: record demonstrations, train policies, evaluate on real rollouts, and deploy, with every result attached to the machine that produced it.',
    siteName: 'Kyros Labs',
    url: 'https://kyroslabs.tech',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kepler: The IDE for Physical AI',
    description: 'The IDE for physical AI. One environment for the whole loop: record demonstrations, train policies, evaluate on real rollouts, and deploy, with every result attached to the machine that produced it.',
  },
  metadataBase: new URL('https://kyroslabs.tech'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-ink">
        <SonarGrid
          className="flex min-h-dvh flex-1 flex-col"
          color="#6b6762"
          baseOpacity={0.16}
          dotRadius={1.2}
          spacing={26}
          pingEvery={9}
          speed={420}
          ringWidth={110}
          amplitude={1.6}
          interactive={false}
        >
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <Footer />
        </SonarGrid>
      </body>
    </html>
  )
}
