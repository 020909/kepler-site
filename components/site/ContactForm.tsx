'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { CheckIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { TOPICS } from '@/lib/forms'

type Props = { kind: 'contact' } | { kind: 'careers'; roles: { slug: string; title: string }[] }

const field = 'h-11 rounded-[6px] border-hairline-strong bg-void px-3.5 text-[15px] text-ink focus-visible:border-white/30 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

/** Contact and careers form. Posts to /api/forms; errors name the problem and the fix. */
export function ContactForm(props: Props) {
  const params = useSearchParams()
  const initialTopic = props.kind === 'careers' ? (params.get('role') ?? props.roles[0].slug) : (TOPICS.find((t) => t.toLowerCase() === params.get('topic')?.toLowerCase()) ?? 'Beta')
  const [topic, setTopic] = useState<string>(initialTopic)
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [emailed, setEmailed] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), kind: props.kind, topic }
    setState('sending')
    setErrors({})
    try {
      const res = await fetch('/api/forms', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
      const body = await res.json().catch(() => ({}))
      if (res.status === 422 && body.fields) {
        setErrors(body.fields)
        setState('idle')
        return
      }
      if (!res.ok) throw new Error(body.error ?? 'That did not go through. Try again in a minute.')
      setEmailed(Boolean(body.emailed))
      setState('done')
    } catch (err) {
      setState('idle')
      toast.error((err as Error).message)
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="rounded-[6px] border border-hairline-strong bg-surface p-8">
        <CheckIcon className="size-5 text-ink" aria-hidden />
        <p className="mt-4 text-[20px] text-ink">{props.kind === 'careers' ? 'Thanks. We read every one.' : 'Thanks. Your message is in.'}</p>
        <p className="mt-2 text-body">{emailed ? 'A receipt is on its way to your inbox. A person replies from their own address.' : 'A person reads it and replies by email.'}</p>
      </div>
    )
  }

  const err = (k: string) => errors[k] && <p id={`${k}-error`} className="mt-1.5 text-[13px] text-fail">{errors[k]}</p>

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <Label htmlFor="name" className="text-[13px] text-body">Name</Label>
        <Input id="name" name="name" autoComplete="name" required maxLength={120} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={`mt-2 ${field}`} />
        {err('name')}
      </div>
      <div>
        <Label htmlFor="email" className="text-[13px] text-body">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={`mt-2 ${field}`} />
        {err('email')}
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="topic" className="text-[13px] text-body">{props.kind === 'careers' ? 'Role' : 'Topic'}</Label>
        <Select value={topic} onValueChange={setTopic}>
          <SelectTrigger id="topic" className={`mt-2 w-full ${field}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border-hairline-strong bg-elevated">
            {props.kind === 'careers'
              ? props.roles.map((r) => <SelectItem key={r.slug} value={r.slug}>{r.title}</SelectItem>)
              : TOPICS.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="message" className="text-[13px] text-body">{props.kind === 'careers' ? 'What have you built?' : 'Message'}</Label>
        <Textarea id="message" name="message" required maxLength={5000} rows={6} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={`mt-2 min-h-36 ${field} h-auto py-3`} />
        {err('message')}
      </div>
      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" size="lg" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : props.kind === 'careers' ? 'Send application' : 'Send message'}</Button>
        <p className="text-[13px] text-mute">We use what you send only to reply, as the <a href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</a> describes. No marketing email.</p>
        <p className="text-[13px] text-mute">We store what you send to reply to it. See the <a href="/privacy" className="underline decoration-hairline-strong underline-offset-4 hover:text-ink">privacy notice</a>.</p>
      </div>
    </form>
  )
}
