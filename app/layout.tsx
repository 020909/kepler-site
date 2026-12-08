import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Montserrat } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/site/Header'
import { Footer } from '@/components/site/Footer'
import { Toaster } from '@/components/ui/sonner'
import { SITE_URL } from '@/lib/site'

const description =
  'Kepler is a Mac app for robot learning. Test a robot model fairly, catch the bad episodes, and prove what changed. Free during beta, simulation only.'

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Kepler: test robot models fairly', template: '%s · Kepler' },
  description,
  applicationName: 'Kepler',
  openGraph: { siteName: 'Kepler by Kyros Labs', type: 'website', url: SITE_URL, description },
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
      </body>
    </html>
  )
}
