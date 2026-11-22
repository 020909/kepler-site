import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Kepler — Physical AI Workspace',
  description: 'A workspace built for robot learning engineers. Record demonstrations, train policies, visualize trajectories — without leaving the tool.',
  openGraph: {
    title: 'Kepler — Physical AI Workspace',
    description: 'Stop switching between five tools. Build robot policies in one place.',
    siteName: 'Kyros Labs',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col bg-bg font-sans text-ink">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
