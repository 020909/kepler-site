import type { Metadata } from 'next'
import Link from 'next/link'
import { LegalPage } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Terms',
  description: 'The terms for using the Kepler beta, a Kyros Labs account and kyroslabs.tech.',
  alternates: { canonical: '/terms' },
}

// Version string stored on new accounts at sign-in (app/signin/page.tsx TERMS_VERSION). Bump both together.
export default function TermsPage() {
  return (
    <LegalPage title="Terms" lede="The terms for using the Kepler beta, a Kyros Labs account and this website." updated="8 December 2026">
      <h2>Agreeing to these terms</h2>
      <p>These terms are an agreement between you and Kyros Labs. Kyros Labs is an independent, unincorporated project, not a registered company; it is operated through the <Link href="/contact">contact form</Link>, which is how to reach us about anything here. You accept them when you tick the box at sign-in, when Kepler asks on first launch, or when you install or use Kepler. If you use Kepler for an organisation, you confirm you may accept these terms for it. If you do not agree, do not use Kepler.</p>

      <h2>Who may use Kepler</h2>
      <p>You must be at least 16 years old and able to form a binding contract. Kepler is not directed to children.</p>

      <h2>The beta and your licence</h2>
      <p>Kepler is a free beta. Kyros Labs grants you a personal, non-exclusive, non-transferable, revocable licence to install and use it for your own work, research and evaluation while the beta runs. You may not sell, rent or redistribute Kepler, publish modified copies, remove its notices, or use it to build a competing product. Open-source components inside Kepler are licensed under their own terms, listed in the app.</p>

      <h2>Simulation only. Not for controlling hardware.</h2>
      <p>Kepler runs simulation. No command it produces reaches a robot, and nothing it reports is a guarantee about how a machine will behave in the real world. Do not use Kepler, or any result, script, policy or recommendation it produces, as the sole basis for operating physical hardware, for safety-critical decisions, or where failure could cause injury, death or damage to property. If you deploy anything to a real machine, you are responsible for testing it and for the safety of everyone around it.</p>

      <h2>Your account</h2>
      <p>An account is optional. If you create one, give a real email address, keep access to it secure, and tell us through the <Link href="/contact?topic=privacy">contact form</Link> if you think it has been misused. We may suspend an account that breaks these terms.</p>

      <h2>Your data, and services you connect</h2>
      <p>Your projects, datasets and results are yours and stay on your computer unless you send them. We claim no rights in them. When you connect Kaggle, Hugging Face, a model provider, your own machines or any host you name, that service’s own terms apply, and its quotas and costs are yours.</p>

      <h2>Acceptable use</h2>
      <p>Do not use Kepler or this site to break the law; to attack, probe or overload any system; to get around rate limits, bot checks or other protections; to submit forms automatically or with someone else’s email address; to access data that is not yours; or to present a result as verified when Kepler says it is not. Do not use Kepler in breach of export control or sanctions laws.</p>

      <h2>Feedback</h2>
      <p>If you send us ideas or feedback, we may use them without owing you anything.</p>

      <h2>Changes and availability</h2>
      <p>Because Kepler is a beta, features may change, break or be removed, and the beta may end. We may change these terms; we will date every change on this page and, for a material change, tell account holders by email before it applies. Pricing after the beta is not decided, and we will tell you before anything costs money.</p>

      <h2>No warranty</h2>
      <p>Kepler and this site are provided “as is” and “as available”, without warranties of any kind, express or implied, including merchantability, fitness for a particular purpose, accuracy of results and non-infringement, to the fullest extent the law allows.</p>

      <h2>Limit of liability</h2>
      <p>To the fullest extent the law allows, Kyros Labs is not liable for any indirect, incidental, special, consequential or punitive damages, or for lost data, lost profits, compute spent, or decisions made on a result. Our total liability for any claim about Kepler or this site is limited to US$100. Some places do not allow these limits, so they may not all apply to you; nothing here limits liability that cannot be limited by law.</p>

      <h2>Indemnity</h2>
      <p>If you use Kepler in breach of these terms or the law, including by deploying its output to hardware, you agree to cover Kyros Labs’ reasonable losses and costs from claims that result.</p>

      <h2>Ending this agreement</h2>
      <p>You may stop using Kepler and delete it at any time (see <Link href="/download#uninstall">how to uninstall</Link>). We may end your licence if you break these terms. The sections on safety, no warranty, limit of liability and indemnity continue after it ends.</p>

      <h2>The rest</h2>
      <p>These terms and the <Link href="/privacy">Privacy Policy</Link> are the whole agreement between us about Kepler. If a court finds part of them unenforceable, the rest still applies. Not enforcing a term is not a waiver of it.</p>

      <h2>Contact</h2>
      <p>Questions about these terms go through the <Link href="/contact?topic=other">contact form</Link>.</p>
    </LegalPage>
  )
}
