import Image from 'next/image'
import Link from 'next/link'

export default function SiteHeader() {
  return (
    <header className="flex w-full items-center px-[20.5px] pt-6 sm:px-[36.5px] sm:pt-10">
      <Link
        href="/"
        aria-label="Kyros Labs, home"
        className="inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70"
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
    </header>
  )
}
