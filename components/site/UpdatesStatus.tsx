'use client'

import { useSearchParams } from 'next/navigation'

const COPY: Record<string, string> = {
  confirmed: 'You are on the list. One email per release.',
  unsubscribed: 'You are unsubscribed. No more release emails.',
  invalid: 'That link did not match a subscription. It may have been used already.',
}

/** Result of a confirm or unsubscribe link, shown once on /changelog. */
export function UpdatesStatus() {
  const s = useSearchParams().get('updates')
  if (!s || !COPY[s]) return null
  return <p role="status" className="mt-6 inline-block rounded-full border border-hairline-strong px-4 py-2 text-[14px] text-ink">{COPY[s]}</p>
}
