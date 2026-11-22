import Link from 'next/link'

const links = [
  { href: '/apply', label: 'Apply' },
  { href: '/updates', label: 'Updates' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-hairline">
      <div className="mx-auto w-full max-w-page px-6 py-16 sm:px-12">
        <div className="flex max-w-content flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-nav text-muted">Kyros Labs &copy; 2026</p>
          <nav aria-label="Secondary" className="flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-nav font-medium text-muted transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
