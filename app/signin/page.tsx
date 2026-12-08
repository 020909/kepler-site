'use client'

/**
 * Sign in to Kepler (7 Dec 2026).
 *
 * Kepler's "Sign in" opens this page with a one-time `state` and the loopback `port` it listens on.
 * The person signs in here (email code, GitHub or Google, all on the Kepler Supabase project), and
 * the page sends the browser to http://127.0.0.1:<port>/auth/handoff with the state and the refresh
 * token in the URL fragment, which no server ever receives. Kepler checks the state and refreshes
 * the token at once, so the copy this page held stops working; the page also forgets it here.
 */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

/** Bump when the Terms change materially; new accounts store the version they accepted. */
const TERMS_VERSION = '2026-12-08'
const ACCEPTANCE_KEY = 'kepler.terms-acceptance'

/** The tick is kept in this tab only, so an OAuth round trip can record it when the provider sends the user back. */
function saveAcceptance() {
  try { sessionStorage.setItem(ACCEPTANCE_KEY, JSON.stringify({ version: TERMS_VERSION, at: new Date().toISOString() })) } catch { /* storage blocked */ }
}
function readAcceptance(): { version: string; at: string } | null {
  try {
    const v = JSON.parse(sessionStorage.getItem(ACCEPTANCE_KEY) ?? 'null') as { version?: string; at?: string } | null
    return v?.version && v.at ? { version: v.version, at: v.at } : null
  } catch { return null }
}
import { createClient, type Session, type SupabaseClient } from '@supabase/supabase-js'

const STORAGE_KEY = 'kepler-signin'
const RESEND_AFTER_MS = 60_000

type Providers = { github: boolean; google: boolean }
type Step =
  | { kind: 'choose' }
  | { kind: 'code'; email: string }
  | { kind: 'handing' }
  | { kind: 'done' }

const fieldClass =
  'h-11 w-full rounded-[6px] border border-hairline-strong bg-transparent px-4 text-[14px] text-ink placeholder:text-mute outline-none transition-colors focus:border-white/30'
const primaryClass =
  'inline-flex h-11 w-full items-center justify-center rounded-full border-none bg-ink px-6 text-[14px] font-medium text-canvas transition-colors hover:bg-ink-hover disabled:opacity-60'
const providerClass =
  'inline-flex h-11 w-full items-center justify-center gap-3 rounded-lg border border-hairline-strong bg-transparent px-6 text-[14px] font-medium text-ink transition-colors hover:border-white/25 disabled:opacity-60'
const quietClass = 'text-[12px] text-mute transition-colors hover:text-ink disabled:hover:text-mute'

function client(): SupabaseClient {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: {
      flowType: 'pkce',
      storageKey: STORAGE_KEY,
      persistSession: true,
      autoRefreshToken: false,
      detectSessionInUrl: true,
    },
  })
}

/** Everything this page stored, so no session outlives the handoff in this browser. */
function forgetHere(): void {
  try {
    for (const key of Object.keys(window.localStorage)) {
      if (key.startsWith(STORAGE_KEY)) window.localStorage.removeItem(key)
    }
  } catch {
    // Storage blocked: nothing was kept either.
  }
}

function validPort(raw: string | null): string | null {
  if (raw === null || !/^\d{4,5}$/.test(raw)) return null
  const port = Number(raw)
  return port >= 1024 && port <= 65535 ? raw : null
}

function GitHubMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  )
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24" />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9" />
    </svg>
  )
}

function SignIn() {
  const params = useSearchParams()
  const state = params.get('state')
  const port = validPort(params.get('port'))
  const fromApp = state !== null && state.length >= 16 && port !== null
  const supabase = useMemo(() => (typeof window === 'undefined' ? null : client()), [])

  const [providers, setProviders] = useState<Providers>({ github: false, google: false })
  const [step, setStep] = useState<Step>({ kind: 'choose' })
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sentAt, setSentAt] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const handed = useRef(false)

  /** Back to Kepler: the fragment carries the session to the loopback page only. */
  const handOff = useCallback(
    (session: Session) => {
      if (!fromApp || handed.current) return
      handed.current = true
      setStep({ kind: 'handing' })
      const fragment = new URLSearchParams({ state: state!, refresh_token: session.refresh_token })
      forgetHere()
      window.location.replace(`http://127.0.0.1:${port}/auth/handoff#${fragment.toString()}`)
      window.setTimeout(() => setStep({ kind: 'done' }), 1500)
    },
    [fromApp, port, state],
  )

  /** Any sign-in (email code, Google, GitHub) records the Terms acceptance on the account if it has none yet. */
  const recording = useRef(false)
  const recordTermsThenHandOff = useCallback(
    async (session: Session) => {
      if (recording.current || handed.current) return
      recording.current = true
      const meta = (session.user.user_metadata ?? {}) as { terms_version?: string }
      const accepted = readAcceptance()
      if (supabase !== null && !meta.terms_version && accepted) {
        const { error: failure } = await supabase.auth.updateUser({ data: { terms_version: accepted.version, terms_accepted_at: accepted.at } })
        if (failure) console.error('signin: could not record terms acceptance', failure.message)
      }
      try { sessionStorage.removeItem(ACCEPTANCE_KEY) } catch { /* storage blocked */ }
      handOff(session)
    },
    [supabase, handOff],
  )

  useEffect(() => {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (!url || !key) return
    fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
      .then((r) => r.json())
      .then((s: { external?: Record<string, boolean> }) =>
        setProviders({ github: s.external?.github === true, google: s.external?.google === true }),
      )
      .catch(() => undefined)
  }, [])

  /** A provider or an emailed link comes back here with a code; the client turns it into a session. */
  useEffect(() => {
    if (supabase === null) return
    const errorText = params.get('error_description')
    // Reads the provider's error from the return URL once; not derivable during render without a reload loop.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (errorText) setError(errorText)
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      // Deferred: Supabase advises against calling its own methods inside this callback.
      if (session) window.setTimeout(() => void recordTermsThenHandOff(session), 0)
    })
    return () => data.subscription.unsubscribe()
  }, [supabase, recordTermsThenHandOff, params])

  const resendIn = Math.max(0, Math.ceil((sentAt + RESEND_AFTER_MS - now) / 1000))
  useEffect(() => {
    if (step.kind !== 'code' || resendIn === 0) return
    const timer = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(timer)
  }, [step.kind, resendIn])

  const back = typeof window === 'undefined' ? '' : `${window.location.origin}/signin?${new URLSearchParams({ state: state ?? '', port: port ?? '' }).toString()}`

  // Clickwrap: nothing is sent until the box is ticked. New accounts record which Terms version they accepted.
  async function sendCode(address: string) {
    if (supabase === null) return
    setBusy(true)
    setError(null)
    saveAcceptance()
    const { error: failure } = await supabase.auth.signInWithOtp({
      email: address,
      options: { shouldCreateUser: true, emailRedirectTo: back, data: { terms_version: TERMS_VERSION, terms_accepted_at: new Date().toISOString() } },
    })
    setBusy(false)
    if (failure) {
      setError(/rate|too many/i.test(failure.message) ? 'Too many tries. Wait a minute, then try again.' : failure.message)
      return
    }
    setStep({ kind: 'code', email: address })
    setCode('')
    setSentAt(Date.now())
    setNow(Date.now())
  }

  async function verify(address: string) {
    if (supabase === null) return
    setBusy(true)
    setError(null)
    const { data, error: failure } = await supabase.auth.verifyOtp({ email: address, token: code, type: 'email' })
    setBusy(false)
    if (failure || !data.session) {
      setError('That code did not work. It may have expired; send a new one.')
      return
    }
    await recordTermsThenHandOff(data.session)
  }

  async function provider(name: 'github' | 'google') {
    if (supabase === null) return
    setBusy(true)
    setError(null)
    saveAcceptance()
    const { error: failure } = await supabase.auth.signInWithOAuth({ provider: name, options: { redirectTo: back } })
    if (failure) {
      setBusy(false)
      setError(failure.message)
    }
  }

  let body: React.ReactNode
  if (!fromApp) {
    body = (
      <p className="text-[17px] text-mute">
        Open Kepler on your Mac and click <span className="text-ink">Sign in</span>. It brings you here and back.
      </p>
    )
  } else if (step.kind === 'handing' || step.kind === 'done') {
    body = (
      <p className="text-[17px] text-mute">
        {step.kind === 'handing' ? 'Signing you in to Kepler…' : 'You are signed in. Go back to Kepler; you can close this tab.'}
      </p>
    )
  } else if (step.kind === 'code') {
    const address = step.email
    body = (
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault()
          void verify(address)
        }}
      >
        <p className="text-[14px] text-mute">
          We sent a 6-digit code to <span className="text-ink">{address}</span>.
        </p>
        <input
          autoFocus
          inputMode="numeric"
          autoComplete="one-time-code"
          aria-label="Code from the email"
          placeholder="123456"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          className={`${fieldClass} text-center tracking-[0.4em]`}
        />
        <button type="submit" disabled={busy || code.length !== 6} className={primaryClass}>
          {busy ? 'Checking…' : 'Sign in'}
        </button>
        <div className="flex items-center justify-between">
          <button type="button" className={quietClass} onClick={() => { setStep({ kind: 'choose' }); setError(null) }}>
            ← Different email
          </button>
          {resendIn > 0 ? (
            <span className="text-[12px] text-mute">Send a new code in {resendIn}s</span>
          ) : (
            <button type="button" className={quietClass} disabled={busy} onClick={() => void sendCode(address)}>
              Send a new code
            </button>
          )}
        </div>
      </form>
    )
  } else {
    body = (
      <div className="space-y-4">
        <label className="flex items-start gap-3 text-[13px] leading-snug text-mute">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[#F5F5F7]" />
          <span>
            I agree to the <a href="/terms" target="_blank" className="text-ink underline underline-offset-2">Terms</a> and the{' '}
            <a href="/privacy" target="_blank" className="text-ink underline underline-offset-2">Privacy Policy</a>.
          </span>
        </label>
        {providers.google ? (
          <button type="button" disabled={busy || !agreed} onClick={() => void provider('google')} className={providerClass}>
            <GoogleMark /> Continue with Google
          </button>
        ) : null}
        {providers.github ? (
          <button type="button" disabled={busy || !agreed} onClick={() => void provider('github')} className={providerClass}>
            <GitHubMark /> Continue with GitHub
          </button>
        ) : null}
        {providers.google || providers.github ? (
          <div className="flex items-center gap-3 py-1 text-[12px] text-mute">
            <span className="h-px flex-1 bg-hairline" /> or <span className="h-px flex-1 bg-hairline" />
          </div>
        ) : null}
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault()
            void sendCode(email.trim())
          }}
        >
          <input
            type="email"
            autoFocus
            autoComplete="email"
            aria-label="Email"
            placeholder="you@lab.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={fieldClass}
          />
          <button type="submit" disabled={busy || !agreed || !/^\S+@\S+\.\S+$/.test(email.trim())} className={primaryClass}>
            {busy ? 'Sending…' : 'Continue with email'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="mx-auto flex w-full max-w-content flex-1 items-start justify-center px-6 pt-32 pb-24 sm:px-12 md:pt-40">
      <div className="w-full max-w-[380px] rounded-[6px] border border-hairline bg-surface p-8">
        <h1 className="text-[26px] leading-tight font-normal text-ink">Sign in to Kepler</h1>
        <p className="mt-2 mb-8 text-[14px] text-mute">With your Kyros Labs account.</p>
        {body}
        {error ? (
          <p role="alert" className="mt-4 text-[14px] text-fail">
            {error}
          </p>
        ) : null}
        <p className="mt-8 text-[12px] text-mute">Your data, runs and keys stay on your Mac.</p>
      </div>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense fallback={null}>
      <SignIn />
    </Suspense>
  )
}
