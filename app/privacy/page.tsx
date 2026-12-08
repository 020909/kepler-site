import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What kyroslabs.tech and the Kepler app collect, why, who processes it, how long it is kept, and how to have it deleted.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" lede="What this site and the Kepler app collect, why, and how to have it removed." updated="7 December 2026">
      <h2>Who we are</h2>
      <p>Kyros Labs makes Kepler and runs kyroslabs.tech. For anything on this page, use the <Link href="/contact?topic=privacy">contact form</Link> with the topic Privacy.</p>

      <h2>What this website collects</h2>
      <ul>
        <li><strong>Contact and careers forms:</strong> your name, email address, the topic or role you pick, and your message. We use them to read and answer you.</li>
        <li><strong>Release notes:</strong> your email address, the time you confirmed it, and the time you unsubscribed if you do. We use it only to send one email per Kepler release.</li>
        <li><strong>A one-way hash of your IP address</strong>, stored with each submission, used only to refuse bursts of more than ten submissions a minute from one connection.</li>
        <li><strong>Sign-in for the app:</strong> when the Kepler app sends you to <code>/signin</code>, you sign in with an emailed code (or GitHub or Google, where offered) through Supabase Auth, and the page hands the session back to the app on your own Mac.</li>
      </ul>
      <p>The site sets no advertising or analytics cookies and runs no third-party trackers. The sign-in page stores its session in your browser only for the moment it takes to hand it to the app, then clears it.</p>

      <h2>What the Kepler app collects</h2>
      <p>Kepler is local-first. Your projects, datasets and results stay on your Mac unless you send them. There is no telemetry and no cloud model. A model test or dataset fetch sends only what its chosen service needs: Hugging Face, your Kaggle account, or a host you name. Report a problem writes a zip into your home folder and waits for you to send it yourself.</p>

      <h2>Who processes it</h2>
      <ul>
        <li><strong>Supabase</strong> stores form submissions, release-note subscriptions and sign-in accounts.</li>
        <li><strong>Resend</strong> sends confirmation emails, copies of your message, and release notes.</li>
        <li><strong>Vercel</strong> hosts this website and keeps standard server logs.</li>
        <li><strong>GitHub</strong> hosts the app downloads; downloading a dmg is a request to GitHub.</li>
      </ul>

      <h2>How long it is kept</h2>
      <p>Messages and applications are kept while we are corresponding with you and deleted on request. A release-notes address is kept until you unsubscribe or ask us to delete it. We do not sell or share any of it.</p>

      <h2>Your choices</h2>
      <p>You can ask to see, correct or delete what we hold about you through the <Link href="/contact?topic=privacy">contact form</Link>. Every release email carries an unsubscribe link that takes effect at once.</p>
    </LegalPage>
  )
}
