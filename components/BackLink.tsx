import Link from 'next/link'

export default function BackLink() {
  return (
    <Link
      href="/"
      className="mb-8 inline-block text-nav font-medium text-muted transition-colors hover:text-ink"
    >
      ← Back to home
    </Link>
  )
}
