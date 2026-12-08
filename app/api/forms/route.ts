import { createHash } from 'node:crypto'
import { formSchema, isBot } from '@/lib/forms'
import { sendEmail } from '@/lib/email'
import { supabase } from '@/lib/supabase'
import { SITE_URL } from '@/lib/site'

const json = (body: unknown, status = 200) => Response.json(body, { status })

function ipHash(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
  return createHash('sha256').update(`${process.env.FORMS_IP_SALT ?? 'kyroslabs-forms'}:${ip}`).digest('hex')
}

export async function POST(req: Request) {
  if (Number(req.headers.get('content-length') ?? 0) > 20_000) return json({ error: 'That message is too long.' }, 413)
  const raw = await req.json().catch(() => null)
  if (raw === null) return json({ error: 'Send the form as JSON.' }, 400)
  if (isBot(raw)) return json({ ok: true, message: 'Check your inbox to confirm.' })

  const parsed = formSchema.safeParse(raw)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message
    return json({ error: 'Some fields need another look.', fields }, 422)
  }
  const f = parsed.data
  const hash = ipHash(req)

  const { data, error } = await supabase().rpc('submit_form', {
    p_kind: f.kind,
    p_email: f.email,
    p_ip_hash: hash,
    p_name: f.kind === 'updates' ? null : f.name,
    p_topic: f.kind === 'updates' ? null : f.topic,
    p_message: f.kind === 'updates' ? null : f.message,
  })
  if (error) {
    if (error.message.includes('rate_limited')) return json({ error: 'Too many messages from this connection. Try again in a minute.' }, 429)
    console.error('forms: submit failed', error.message)
    return json({ error: 'That did not go through on our side. Try again in a minute.' }, 500)
  }

  try {
    if (f.kind === 'updates') {
      const token = String(data)
      await sendEmail({
        to: f.email,
        subject: 'Confirm Kepler release notes',
        text: `Confirm that you want one email per Kepler release:\n${SITE_URL}/updates/confirm?token=${token}\n\nIf you did not ask for this, ignore this email and nothing will be sent.\n\nUnsubscribe at any time: ${SITE_URL}/updates/unsubscribe?token=${token}\n\nKyros Labs`,
      })
      return json({ ok: true, message: 'Check your inbox to confirm.' })
    }
    const notify = process.env.NOTIFY_EMAIL
    if (notify) {
      await sendEmail({
        to: notify,
        replyTo: f.email,
        subject: `[${f.kind === 'careers' ? 'Careers' : f.topic}] ${f.name}`,
        text: `${f.name} <${f.email}>\nKind: ${f.kind}\nTopic: ${f.topic}\n\n${f.message}`,
      })
    }
    await sendEmail({
      to: f.email,
      subject: f.kind === 'careers' ? 'We have your application' : 'We have your message',
      text: `Thanks, ${f.name}. This is a copy of what you sent to Kyros Labs. A person reads every message and replies from their own address.\n\n---\n${f.message}\n---\n\nKyros Labs · ${SITE_URL}`,
    })
  } catch (err) {
    // The submission is stored; a failed email must not lose it or fail the form.
    console.error('forms: email failed', (err as Error).message)
  }
  return json({ ok: true })
}
