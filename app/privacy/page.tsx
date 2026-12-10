import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What kyroslabs.tech and the Kepler app collect, why, the legal basis, who processes it, how long it is kept, and your rights.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" lede="What this site and the Kepler app collect, why, and how to have it removed." updated="8 December 2026">
      <h2>Who we are</h2>
      <p>Kyros Labs makes Kepler and runs kyroslabs.tech, and is responsible for the personal data described here. Kyros Labs is an independent, unincorporated project, not a registered company, operated through the <Link href="/contact?topic=privacy">contact form</Link>. For anything on this page, use the <Link href="/contact?topic=privacy">contact form</Link> with the topic Privacy. We answer within 30 days.</p>

      <h2>The short version</h2>
      <p>The Kepler app keeps your work on your computer and has no telemetry. This website collects only what you type into a form or sign-in, what is needed to stop abuse, and cookieless page-view counts. We do not sell or share personal information, and we send no marketing email unless you subscribe and confirm.</p>

      <h2>What this website collects, and why</h2>
      <ul>
        <li><strong>Beta download form:</strong> your email address and machine, and anything optional you add (name, handle, stack, what you will test first), so we can give you the right installer and later ask how it went. We send that one email with the download link and may reply to ask for feedback; no marketing email. Legal basis: steps you ask for, and our legitimate interest in improving the beta.</li>
        <li><strong>Contact and careers forms:</strong> your name, email address, the topic or role you pick, and your message, so we can read and answer you. Legal basis: our legitimate interest in replying, or steps you ask for before a contract.</li>
        <li><strong>Release notes:</strong> your email address, when you agreed and to which wording, when you confirmed, and when you unsubscribed if you do. We send one email per Kepler release and nothing else. Legal basis: your consent, given by subscribing and then clicking the link we email you. You can withdraw it at any time.</li>
        <li><strong>Account sign-in for the app:</strong> your email address (and your GitHub or Google account identifier if you use those), sign-in times, and which version of the <Link href="/terms">Terms</Link> you accepted and when. Legal basis: providing the account you asked for.</li>
        <li><strong>Abuse prevention:</strong> a one-way hash of your IP address stored with each form submission, used to limit how often one connection or one email address can submit; and Vercel BotID, which runs a check in your browser when a form is sent to tell people from automated scripts. Legal basis: our legitimate interest in keeping the site and other people’s inboxes safe from spam.</li>
        <li><strong>Server logs:</strong> Vercel, which hosts the site, keeps standard request logs (IP address, browser, pages requested) for a short time for security and operations.</li>
      </ul>
      <p>The site sets no advertising or analytics cookies and runs no third-party trackers. It uses Vercel Web Analytics to count page views. It sets no cookies and shows us totals (pages, referring sites, countries, devices), not who you are. The sign-in page keeps its session in your browser only long enough to hand it to the app, then clears it.</p>

      <h2>What the Kepler app collects</h2>
      <p>Kepler is local-first. Your projects, datasets, results and keys stay on your computer unless you send them. There is no telemetry: no usage data, crash reports or analytics. On first launch the app asks you to accept the Terms and this policy (version 2026-12-08) and records your answer on your computer only. Send feedback and Report a bug open your browser; nothing is sent from the app. A model test or dataset fetch sends only what its chosen service needs: Hugging Face, your Kaggle account, or a host you name, each under that service’s own privacy terms. Report a problem writes a zip into your home folder and waits for you to send it yourself.</p>
      <p>Signing in to a Kyros Labs account from the app is optional; it uses the sign-in described above, and the app keeps its sign-in token in your login keychain on macOS, or on Linux in ~/.kepler/keychain.json, a file only you can read. Settings &gt; Profile &gt; Delete local data / Request account deletion signs you out, removes that token, and opens a Privacy request to delete your account on our servers, which we answer within 30 days. Cloud model calls happen only if you turn on Allow cloud calls in the app and add your own key for a provider (Anthropic, OpenAI, OpenRouter, Gemini or NVIDIA NIM). What the agent sends then goes to that provider under its own terms, using your key, not through us.</p>

      <h2>Who processes it for us</h2>
      <ul>
        <li><strong>Supabase</strong> stores form submissions, release-note subscriptions and sign-in accounts.</li>
        <li><strong>Resend</strong> sends confirmation emails, replies and release notes.</li>
        <li><strong>Vercel</strong> hosts this website, keeps server logs, runs BotID and counts page views with Web Analytics.</li>
        <li><strong>GitHub</strong> hosts the app downloads; downloading a dmg is a request to GitHub.</li>
      </ul>
      <p>These providers process data in the United States on our behalf, under their own data processing terms. If you are outside the United States, your data is transferred there.</p>

      <h2>How long it is kept</h2>
      <ul>
        <li>Messages: up to 2 years after our last exchange, or sooner if you ask.</li>
        <li>Job applications: up to 1 year, or sooner if you ask.</li>
        <li>Release-notes addresses: until you unsubscribe; we then keep only the address and dates, so we never email you again by mistake, unless you ask us to delete them too. Unconfirmed sign-ups are deleted after 30 days.</li>
        <li>Accounts: until you ask us to delete yours.</li>
      </ul>

      <h2>Your rights</h2>
      <p>You can ask to see, correct, delete or export what we hold about you, object to how we use it, or withdraw consent, through the <Link href="/contact?topic=privacy">contact form</Link>. Every release email carries an unsubscribe link that works in one click. If you are in the EU, UK or a similar jurisdiction, you can also complain to your data protection authority. If you are in California: we do not sell or share personal information and do not use sensitive personal information, and we will not treat you differently for using your rights.</p>

      <h2>Children</h2>
      <p>Kepler and this site are not directed to children under 16, and we do not knowingly collect their data. If you think a child has given us data, tell us and we will delete it.</p>

      <h2>Security</h2>
      <p>Data is sent over HTTPS. Form data sits in tables that the public cannot read, reached only through narrow functions with rate limits. IP addresses are stored only as salted one-way hashes. No method is perfectly secure; if a breach affects you, we will tell you as the law requires.</p>

      <h2>Changes</h2>
      <p>We date every change on this page. If a change affects how we use data you already gave us, we will tell you before it applies.</p>
    </LegalPage>
  )
}
