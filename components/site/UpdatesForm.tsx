'use client'

import { useState } from 'react'
import { ArrowRightIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type State = { kind: 'idle' } | { kind: 'sending' } | { kind: 'done'; message: string } | { kind: 'error'; message: string }

/** Email field for release notes. Posts to /api/forms; a confirmation email follows (double opt-in). */
export function UpdatesForm({ className }: { className?: string }) {
  const [state, setState] = useState<State>({ kind: 'idle' })

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setState({ kind: 'sending' })
    try {
      const res = await fetch('/api/forms', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ kind: 'updates', ...data }) })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error((body.fields && Object.values(body.fields)[0]) || body.error || 'That did not go through. Try again in a minute.')
      setState({ kind: 'done', message: body.message ?? 'Saved.' })
    } catch (err) {
      setState({ kind: 'error', message: (err as Error).message })
    }
  }

  return (
    <form onSubmit={submit} className={cn('w-full max-w-sm', className)} noValidate>
      <label htmlFor="updates-email" className="text-[14px] text-ink">Release notes by email</label>
      <p className="mt-1 text-[13px] text-mute">One email per release, sent only after you confirm. Subscribing means you agree to the <a href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</a>; unsubscribe in one click.</p>
      <div className="mt-4 flex h-10 items-center rounded-full border border-hairline-strong pl-4 pr-1 focus-within:border-white/30 has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-focus">
        <input id="updates-email" name="email" type="email" required autoComplete="email" placeholder="you@lab.org"
          className="min-w-0 flex-1 bg-transparent text-[14px] text-ink outline-none" aria-describedby="updates-status" />
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button type="submit" disabled={state.kind === 'sending'} aria-label="Subscribe"
          className="inline-flex size-8 items-center justify-center rounded-full bg-ink text-canvas transition-colors duration-[140ms] ease-snap hover:bg-ink-hover disabled:opacity-40">
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
      <p id="updates-status" role="status" className={cn('mt-2 min-h-5 text-[13px]', state.kind === 'error' ? 'text-fail' : 'text-mute')}>
        {state.kind === 'done' || state.kind === 'error' ? state.message : ''}
      </p>
    </form>
  )
}
