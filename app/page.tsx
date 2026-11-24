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
        The IDE for physical AI.
      </h1>

      <div className="mt-20 max-w-content space-y-6 text-lede text-ink">
        <p>Software engineers live in Cursor. Engineers building physical systems do not have their equivalent. The work is spread across an editor, a simulator, a data pipeline, a training script and a viewer, and none of those tools knows what the others are doing. The engineer is the integration layer, and every hour spent on that seam is an hour not spent on the robot.</p>
        <p>Kepler is one environment for the whole loop. Record demonstrations, train policies, evaluate them on real rollouts, and deploy, with every result attached to the machine that produced it. Not a replacement for Isaac, MuJoCo or ROS 2. The layer above them that remembers.</p>
        <p>Robotics companies, drone teams, aerospace, defence, and every lab building systems where software controls something in the real world. If your work ends with a physical thing moving, Kepler is being built for you.</p>
        <p>We are opening early access to a small number of teams. Join the waitlist and we will reach out.</p>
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
