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
    <div className="max-w-content mx-auto px-12 py-20">
      <h1 className="text-3xl font-normal text-ink leading-tight mb-12">
        Stop switching between five tools.<br />
        Build robot policies in one place.
      </h1>

      <div className="space-y-6 text-ink text-[17px] leading-[1.75]">
        <p>
          Training a robot today means bouncing between VS Code, the ROS 2 CLI, Isaac Sim,
          a LeRobot script, and Rerun — five windows, five contexts, one task. The gap between
          writing a policy and knowing why it fails costs hours every iteration.
        </p>
        <p>
          Kepler is a workspace built for physical AI engineers. Record demonstrations, train
          policies, visualize trajectories, and replay episodes without leaving the tool. Every
          step in one context, every failure traceable.
        </p>
        <p>
          We're building for the engineers who think robot learning should feel like writing
          code — fast, tight feedback loops, no ritual context-switching.
        </p>
        <p>
          If that's your daily frustration, we want to hear from you.
        </p>
      </div>

      <div className="mt-16">
        {status === 'success' ? (
          <p className="text-accent text-sm">You're on the list. We'll reach out when early access opens.</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-transparent border border-[rgba(255,255,255,0.15)] text-ink placeholder:text-ink-dim rounded-none px-4 py-3 text-sm outline-none focus:border-[rgba(255,255,255,0.4)] transition-colors"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-6 py-3 text-sm bg-transparent border border-[rgba(255,255,255,0.15)] text-ink hover:border-accent hover:text-accent transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              {status === 'loading' ? 'Joining...' : 'Join the waitlist →'}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="text-red-400 text-sm mt-2">Something went wrong. Try again.</p>
        )}
        {status !== 'success' && (
          <p className="text-ink-dim text-xs mt-3">No spam. We'll reach out when early access opens.</p>
        )}
      </div>
    </div>
  )
}
