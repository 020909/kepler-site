'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowDownIcon, CheckIcon } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { MACHINES, STACKS } from '@/lib/forms'
import { formatMB, release } from '@/lib/releases'
import { cn } from '@/lib/utils'

const field = 'h-11 rounded-[8px] border-hairline-strong bg-void px-3.5 text-[15px] text-ink focus-visible:border-white/30 focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

type Download = { label: string; file: string; url: string; bytes: number }

/** The files for the machine someone picked, best match first. Windows has none yet. */
export function downloadsFor(machine: string): Download[] {
  const mac = (arch: 'arm64' | 'x64') => release.assets.filter((a) => a.arch === arch).map((a) => ({ label: `macOS, ${a.label}`, file: a.file, url: a.url, bytes: a.bytes }))
  if (machine.startsWith('Mac, Apple')) return mac('arm64')
  if (machine.startsWith('Mac, Intel')) return mac('x64')
  if (machine.startsWith('Ubuntu')) return release.linux.map((a) => ({ label: `Linux, ${a.label}`, file: a.file, url: a.url, bytes: a.bytes }))
  return []
}

/** A row of pill-shaped radio buttons; one choice, keyboard-friendly (arrow keys move between them). */
function Choice({ name, label, options, value, onChange, error }: { name: string; label: React.ReactNode; options: readonly string[]; value: string; onChange: (v: string) => void; error?: string }) {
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

function Done({ machine, emailed }: { machine: string; emailed: boolean }) {
  const files = downloadsFor(machine)
  const panel = useRef<HTMLDivElement>(null)
  // The form is taller than this panel, so a phone would be left looking at empty space below it.
  useEffect(() => panel.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), [])
  if (files.length === 0) {
    return (
      <div ref={panel} role="status" className="rounded-[16px] border border-hairline-strong bg-[#0e0e11] p-8 md:p-10">
        <span className="flex size-10 items-center justify-center rounded-full bg-white/[0.06]"><CheckIcon className="size-5 text-ink" aria-hidden /></span>
        <p className="mt-6 text-[22px] leading-snug text-ink">Kepler runs on macOS and Linux x64 today. There is no Windows build yet; we will email you once if that changes.</p>
      </div>
    )
  }
  return (
    <div ref={panel} role="status" className="rounded-[16px] border border-hairline-strong bg-[#0e0e11] p-8 md:p-10">
      <span className="flex size-10 items-center justify-center rounded-full bg-white/[0.06]"><CheckIcon className="size-5 text-ink" aria-hidden /></span>
      <p className="mt-6 text-[22px] leading-snug text-ink">Your download is ready. Kepler {release.version}, free during the beta.</p>
      <ul className="mt-8 flex flex-col gap-3">
        {files.map((f) => (
          <li key={f.file}>
            <Button asChild size="lg" className="w-full justify-between sm:w-auto">
              <a href={f.url} download>
                <span className="flex items-center gap-2"><ArrowDownIcon aria-hidden /> {f.label}</span>
                <span className="ml-4 font-mono text-[12px] opacity-70">{formatMB(f.bytes)}</span>
              </a>
            </Button>
          </li>
        ))}
      </ul>
      {machine.startsWith('Mac') && (
        <p className="mt-6 text-[14px] leading-relaxed text-mute">
          The build is unsigned, so macOS refuses the first open. Right-click Kepler in Applications and choose Open, once.
        </p>
      )}
      <p className="mt-4 text-[14px] leading-relaxed text-mute">
        Other platforms, checksums and install steps are on the <a href="/download" className="text-body underline underline-offset-2 hover:text-ink">download page</a>.{emailed ? ' We also emailed you the link; reply to that email with what Kepler found in your own data.' : ' Point Kepler at your own dataset first and tell us what it found.'}
      </p>
    </div>
  )
}

export function ApplyForm() {
  const [machine, setMachine] = useState('')
  const [stack, setStack] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [emailed, setEmailed] = useState(false)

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
      setEmailed(body.emailed === true)
      setState('done')
    } catch (err) {
      setState('idle')
      toast.error((err as Error).message)
    }
  }

  if (state === 'done') return <Done machine={machine} emailed={emailed} />

  const err = (k: string) => errors[k] && <p id={`${k}-error`} className="mt-1.5 text-[13px] text-fail">{errors[k]}</p>
  const optional = <span className="text-mute">(optional)</span>

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-6 rounded-[16px] border border-hairline-strong bg-[#0e0e11] p-6 sm:grid-cols-2 md:p-8">
      <div className="sm:col-span-2">
        <Label htmlFor="email" className="text-[13px] text-body">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="work, lab or personal" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={`mt-2 ${field}`} />
        {err('email')}
      </div>
      <div className="sm:col-span-2">
        <Choice name="machine" label="Machine" options={MACHINES} value={machine} onChange={setMachine} error={errors.machine} />
      </div>

      <div className="border-t border-hairline pt-6 sm:col-span-2">
        <p className="text-[13px] text-mute">The rest is optional. It helps us know what to fix first.</p>
      </div>
      <div>
        <Label htmlFor="name" className="text-[13px] text-body">Name {optional}</Label>
        <Input id="name" name="name" autoComplete="name" maxLength={120} className={`mt-2 ${field}`} />
      </div>
      <div>
        <Label htmlFor="handle" className="text-[13px] text-body">X or GitHub handle {optional}</Label>
        <Input id="handle" name="handle" maxLength={80} placeholder="@you" aria-invalid={!!errors.handle} aria-describedby={errors.handle ? 'handle-error' : undefined} className={`mt-2 ${field}`} />
        {err('handle')}
      </div>
      <div className="sm:col-span-2">
        <Choice name="stack" label={<>Main robotics stack {optional}</>} options={STACKS} value={stack} onChange={setStack} />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="first_test" className="text-[13px] text-body">What dataset, model or arm will you test first? {optional}</Label>
        <Textarea id="first_test" name="first_test" maxLength={500} rows={2} className={`mt-2 ${field} h-auto min-h-20 py-3`} />
      </div>
      {/* Honeypot: hidden from people and assistive tech; bots fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Company website</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2">
        <Button type="submit" size="lg" disabled={state === 'sending'} className="w-full sm:w-auto sm:self-start">{state === 'sending' ? 'Getting your download…' : 'Get the download'}</Button>
        <p className="text-[13px] text-mute">The download appears right here. We use your email only to run the beta and ask how it went, as the <a href="/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</a> describes. No marketing email.</p>
      </div>
    </form>
  )
}
