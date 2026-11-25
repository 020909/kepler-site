import Link from 'next/link'

export const metadata = {
  title: 'Page not found: Kepler',
}

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
      <p className="text-label font-semibold uppercase text-muted">404</p>
      <h1 className="mt-6 max-w-content text-title font-normal text-ink">
        This page is not here
      </h1>
      <p className="mt-8 max-w-content text-lede text-muted">
        The link you followed points at a page this site does not have. Head back home and pick up from there.
      </p>
      <p className="mt-10">
        <Link
          href="/"
          className="text-nav font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
        >
          Back to home
        </Link>
      </p>
    </div>
  )
}
