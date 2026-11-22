import Image from 'next/image'
import Link from 'next/link'

export default function SiteHeader() {
  return (
    <header className="mx-auto w-full max-w-page px-6 sm:px-12">
      <div className="flex h-16 max-w-content items-center">
        <Link
          href="/"
          aria-label="Kyros Labs, home"
          className="-ml-1 inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70"
        >
          <Image
            src="/kyros-logo.png"
            alt=""
            width={512}
            height={512}
            priority
            className="h-9 w-9"
          />
        </Link>
      </div>
    </header>
  )
}
