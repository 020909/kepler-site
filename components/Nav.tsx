import Link from 'next/link'

const links = [
  { href: '/apply', label: 'Apply' },
  { href: '/updates', label: 'Updates' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <nav className="sticky top-0 z-50 h-16 border-b border-hairline bg-bg">
      <div className="mx-auto h-full w-full max-w-page px-6 sm:px-12">
        <div className="flex h-full max-w-content items-center justify-between">
          <Link
            href="/"
            className="text-nav font-medium text-accent transition-colors hover:text-accent-hover"
          >
            Kyros Labs
          </Link>
          <div className="flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-nav font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}
