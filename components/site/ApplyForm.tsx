'use client'

import { useState } from 'react'
import { CheckIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MACHINES, STACKS } from '@/lib/forms'
import { cn } from '@/lib/utils'

const field = 'h-11 rounded-[8px] border-hairline-strong bg-void px-3.5 text-[15px] text-ink focus-visible:border-white/30 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

export const APPLIED_MESSAGE = 'You’re on the Cohort 1 list. We onboard macOS testers (Apple Silicon and Intel) in small batches first, and will email your private download link when your slot opens. Linux applicants will be told when Cohort 2 opens.'

/** A row of pill-shaped radio buttons; one choice, keyboard-friendly (arrow keys move between them). */
function Choice({ name, label, options, value, onChange, error }: { name: string; label: string; options: readonly string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="text-[13px] text-body">{label}</legend>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className={cn(
            'cursor-pointer rounded-full border px-3.5 py-2 text-[14px] transition-colors duration-[140ms] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus',
            value === o ? 'border-ink bg-ink text-canvas' : 'border-hairline-strong text-body hover:border-white/25 hover:text-ink',
          )}>
            <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" />
            {o}
          </label>
        ))}
      </div>
      {error && <p id={`${name}-error`} className="mt-1.5 text-[13px] text-fail">{error}</p>}
    </fieldset>
  )
}

export function ApplyForm() {
  const [machine, setMachine] = useState('')
  const [stack, setStack] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [doneMessage, setDoneMessage] = useState(APPLIED_MESSAGE)
  const [errors, setErrors] = useState<Record<string, string>>({})

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), kind: 'apply', machine, stack }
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
      if (body.message === 'You are already on the Cohort 1 list.') setDoneMessage('You’re already on the Cohort 1 list. We will email your private download link when your slot opens.')
      setState('done')
    } catch (err) {
      setState('idle')
      toast.error((err as Error).message)
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="rounded-[16px] border border-hairline-strong bg-[#0e0e11] p-8 md:p-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-white/[0.06]"><CheckIcon className="size-5 text-ink" aria-hidden /></span>
        <p className="mt-6 text-[22px] leading-snug text-ink">{doneMessage}</p>
      </div>
    )
  }

  const err = (k: string) => errors[k] && <p id={`${k}-error`} className="mt-1.5 text-[13px] text-fail">{errors[k]}</p>

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-6 rounded-[16px] border border-hairline-strong bg-[#0e0e11] p-6 sm:grid-cols-2 md:p-8">
      <div>
        <Label htmlFor="name" className="text-[13px] text-body">Name</Label>
        <Input id="name" name="name" autoComplete="name" required maxLength={120} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={`mt-2 ${field}`} />
        {err('name')}
      </div>
      <div>
        <Label htmlFor="email" className="text-[13px] text-body">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="work, lab or personal" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={`mt-2 ${field}`} />
        {err('email')}
      </div>
      <div className="sm:col-span-2">
        <Choice name="machine" label="Machine" options={MACHINES} value={machine} onChange={setMachine} error={errors.machine} />
      </div>
      <div className="sm:col-span-2">
        <Choice name="stack" label="Main robotics stack" options={STACKS} value={stack} onChange={setStack} error={errors.stack} />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="first_test" className="text-[13px] text-body">What dataset, model or arm will you test first?</Label>
        <Textarea id="first_test" name="first_test" required maxLength={500} rows={3} aria-invalid={!!errors.first_test} aria-describedby={errors.first_test ? 'first_test-error' : undefined} className={`mt-2 ${field} h-auto min-h-24 py-3`} />
        {err('first_test')}
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="handle" className="text-[13px] text-body">X or GitHub handle <span className="text-mute">(optional)</span></Label>
        <Input id="handle" name="handle" maxLength={80} placeholder="@you" aria-invalid={!!errors.handle} aria-describedby={errors.handle ? 'handle-error' : undefined} className={`mt-2 ${field}`} />
        {err('handle')}
      </div>
      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <Button type="submit" size="lg" disabled={state === 'sending'} className="w-full sm:w-auto sm:self-start">{state === 'sending' ? 'Sending…' : 'Request beta access'}</Button>
        <p className="text-[13px] text-mute">We use this only to run the beta and email you your download link, as the <a href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</a> describes. No marketing email.</p>
      </div>
    </form>
  )
}
