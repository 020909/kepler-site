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
  title: 'Kyros Labs',
  description: 'A workspace built for robot learning engineers. Record demonstrations, train policies, and visualize trajectories without leaving the tool.',
  openGraph: {
    title: 'Kyros Labs',
    description: 'A workspace where robot learning engineers record demonstrations, train policies and trace failures in one place.',
    siteName: 'Kyros Labs',
    url: 'https://kyroslabs.tech',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Kyros Labs',
    description: 'A workspace built for robot learning engineers. Record demonstrations, train policies, and visualize trajectories without leaving the tool.',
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
