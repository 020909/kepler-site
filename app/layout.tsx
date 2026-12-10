import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Montserrat } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/site/Header'
import { Footer } from '@/components/site/Footer'
import { Toaster } from '@/components/ui/sonner'
import { Analytics } from '@vercel/analytics/next'
import { SITE_URL } from '@/lib/site'

const description =
  'Kepler is a desktop app for physical AI on macOS and Linux: robot policy evaluation for VLA models like pi0 and GR00T, a LeRobot and ROS 2 MCAP dataset viewer that ranks bad episodes, and signed results. Free during beta.'

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Kepler: robot policy evaluation and dataset quality for physical AI · Kyros Labs', template: '%s · Kepler by Kyros Labs' },
  description,
  applicationName: 'Kepler',
  keywords: ['physical AI tools', 'robot policy evaluation', 'VLA model evaluation', 'LeRobot dataset viewer', 'LeRobot dataset visualizer', 'LeRobot dataset v3', 'rosbag2 MCAP', 'robot dataset quality', 'pi0 evaluation', 'GR00T evaluation', 'Isaac Lab Arena results', 'MuJoCo', 'sim to real gap', 'robot learning'],
  openGraph: { siteName: 'Kyros Labs', type: 'website', url: SITE_URL, description },
  twitter: { card: 'summary_large_image', description },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = { themeColor: '#070709', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${montserrat.variable}`}>
      <body className="flex min-h-dvh flex-col bg-canvas font-sans text-body">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-canvas">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <Toaster position="bottom-center" />
        <Analytics />
      </body>
    </html>
  )
}
