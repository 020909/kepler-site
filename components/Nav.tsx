import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-bg border-b border-[rgba(255,255,255,0.08)]">
      <div className="max-w-content mx-auto px-12 py-5 flex items-center justify-between flex-wrap gap-3">
        <Link href="/" className="text-ink text-sm tracking-wide hover:text-accent transition-colors">
          Kyros Labs
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/apply" className="text-ink-dim text-sm hover:text-ink transition-colors">
            Apply
          </Link>
          <Link href="/updates" className="text-ink-dim text-sm hover:text-ink transition-colors">
            Updates
          </Link>
          <Link href="/contact" className="text-ink-dim text-sm hover:text-ink transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}
