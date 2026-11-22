'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

const roleOptions = [
  { value: '', label: 'General' },
  { value: 'technical-cofounder', label: 'Technical Co-founder' },
  { value: 'founding-engineer', label: 'Founding Engineer' },
  { value: 'robotics-ml-engineer', label: 'Robotics / ML Engineer' },
]

function ContactForm() {
  const searchParams = useSearchParams()
  const [form, setForm] = useState({
    name: '',
    email: '',
    role: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  useEffect(() => {
    const role = searchParams.get('role') ?? ''
    if (role) setForm((f) => ({ ...f, role }))
  }, [searchParams])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass = "w-full bg-transparent border border-[rgba(255,255,255,0.15)] text-ink placeholder:text-ink-dim px-4 py-3 text-sm outline-none focus:border-[rgba(255,255,255,0.4)] transition-colors rounded-none"

  if (status === 'success') {
    return (
      <div className="max-w-content mx-auto px-12 py-20">
        <h1 className="text-2xl font-normal text-ink mb-8">Contact</h1>
        <p className="text-accent">Got it. We'll be in touch.</p>
      </div>
    )
  }

  return (
    <div className="max-w-content mx-auto px-12 py-20">
      <h1 className="text-2xl font-normal text-ink mb-12">Contact</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs text-ink-dim uppercase tracking-widest mb-2">Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs text-ink-dim uppercase tracking-widest mb-2">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs text-ink-dim uppercase tracking-widest mb-2">Subject</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className={`${inputClass} appearance-none cursor-pointer`}
          >
            {roleOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#1a1a1a] text-ink">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-ink-dim uppercase tracking-widest mb-2">Message</label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us what you've built or what you're working on."
            required
            rows={5}
            className={inputClass}
          />
        </div>

        {status === 'error' && (
          <p className="text-red-400 text-sm">Something went wrong. Try again.</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="px-6 py-3 text-sm bg-transparent border border-[rgba(255,255,255,0.15)] text-ink hover:border-accent hover:text-accent transition-colors disabled:opacity-50"
        >
          {status === 'loading' ? 'Sending...' : 'Send →'}
        </button>
      </form>
    </div>
  )
}

export default function Contact() {
  return (
    <Suspense fallback={<div className="max-w-content mx-auto px-12 py-20"><p className="text-ink-dim">Loading...</p></div>}>
      <ContactForm />
    </Suspense>
  )
}
