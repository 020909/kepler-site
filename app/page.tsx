'use client'

import { useState } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email) return
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) {
        setStatus('success')
        setEmail('')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
      <h1 className="text-[32px] leading-[1.1] tracking-[-1.1px] font-normal text-ink md:text-[44px] md:tracking-[-1.6px] lg:text-display lg:tracking-[-2px]">
        Stop switching between five tools.
        <br />
        Build robot policies in one place.
      </h1>

      <div className="mt-20 max-w-content space-y-6 text-lede text-ink">
        <p>Training a robot today means bouncing between VS Code, the ROS 2 CLI, Isaac Sim, a LeRobot script, and Rerun: five windows, five contexts, one task. The gap between writing a policy and knowing why it fails costs hours every iteration.</p>
        <p>Kepler is a workspace built for physical AI engineers. Record demonstrations, train policies, visualize trajectories, and replay episodes without leaving the tool. Every step in one context, every failure traceable.</p>
        <p>We're building for the engineers who think robot learning should feel like writing code: fast, tight feedback loops, and no ritual context switching.</p>
        <p>If that's your daily frustration, we want to hear from you.</p>
      </div>

      <div className="mt-20 max-w-content">
        {status === 'success' ? (
          <p className="text-lede text-ink">
            You're on the list. We'll reach out when early access opens.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              aria-label="Email address"
              className="h-11 w-full rounded-lg border border-field bg-transparent px-4 text-nav text-ink placeholder:text-muted transition-colors focus:border-field-focus sm:flex-1"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg border-none bg-accent px-6 text-nav font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {status === 'loading' ? 'Joining...' : 'Join the waitlist →'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="mt-3 text-caption text-danger">Something went wrong. Try again.</p>
        )}
        {status !== 'success' && (
          <p className="mt-4 text-caption text-muted">No spam. We'll reach out when early access opens.</p>
        )}
      </div>
    </div>
  )
}
