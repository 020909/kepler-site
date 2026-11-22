'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import BackLink from '@/components/BackLink'

const roleOptions = [
  { value: '', label: 'General' },
  { value: 'founding-engineer', label: 'Founding Engineer' },
  { value: 'robotics-ml-engineer', label: 'Robotics / ML Engineer' },
]

const fieldClass =
  'w-full rounded-lg border border-field bg-transparent px-4 text-nav text-ink placeholder:text-muted outline-none transition-colors focus:border-field-focus'

const labelClass = 'mb-2 block text-label font-semibold uppercase text-muted'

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

  if (status === 'success') {
    return (
      <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
        <BackLink />
      <h1 className="max-w-content text-title font-normal text-ink">Contact</h1>
        <p className="mt-8 max-w-content text-lede text-ink">Got it. We'll be in touch.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
      <BackLink />
      <h1 className="max-w-content text-title font-normal text-ink">Contact</h1>

      <form onSubmit={handleSubmit} className="mt-16 max-w-content space-y-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>Name</label>
          <input
            id="contact-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className={`${fieldClass} h-11`}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className={labelClass}>Email</label>
          <input
            id="contact-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required
            className={`${fieldClass} h-11`}
          />
        </div>

        <div>
          <label htmlFor="contact-role" className={labelClass}>Subject</label>
          <select
            id="contact-role"
            name="role"
            value={form.role}
            onChange={handleChange}
            className={`${fieldClass} h-11 cursor-pointer appearance-none`}
          >
            {roleOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-bg text-ink">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className={labelClass}>Message</label>
          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us what you've built or what you're working on."
            required
            rows={5}
            className={`${fieldClass} py-3 leading-relaxed`}
          />
        </div>

        {status === 'error' && (
          <p className="text-caption text-danger">Something went wrong. Try again.</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="inline-flex h-11 items-center justify-center rounded-lg border-none bg-accent px-6 text-nav font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          {status === 'loading' ? 'Sending...' : 'Send →'}
        </button>
      </form>
    </div>
  )
}

export default function Contact() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
          <p className="max-w-content text-lede text-muted">Loading...</p>
        </div>
      }
    >
      <ContactForm />
    </Suspense>
  )
}
