import { createHash } from 'node:crypto'
import { checkBotId } from 'botid/server'
import { formSchema, isBot } from '@/lib/forms'
import { emailEnabled, sendEmail } from '@/lib/email'
import { buildEmails } from '@/lib/form-emails'
import { supabase } from '@/lib/supabase'
import { SITE_URL } from '@/lib/site'

const json = (body: unknown, status = 200) => Response.json(body, { status })

function ipHash(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown'
  return createHash('sha256').update(`${process.env.FORMS_IP_SALT ?? 'kyroslabs-forms'}:${ip}`).digest('hex')
}

/** Vercel's invisible bot check. Only runs on Vercel; if the check itself fails, the database limits still hold. */
async function looksLikeBot() {
  if (!process.env.VERCEL) return false
  try {
    return (await checkBotId()).isBot
  } catch (err) {
    console.error('forms: bot check failed', (err as Error).message)
    return false
  }
}

export async function POST(req: Request) {
  if (await looksLikeBot()) return json({ error: 'That looked automated. Try again from a browser.' }, 403)
  if (Number(req.headers.get('content-length') ?? 0) > 20_000) return json({ error: 'That message is too long.' }, 413)
  const raw = await req.json().catch(() => null)
  if (raw === null) return json({ error: 'Send the form as JSON.' }, 400)
  if (isBot(raw)) return json({ ok: true, emailed: false, message: 'Saved.' })

  const parsed = formSchema.safeParse(raw)
  if (!parsed.success) {
    const fields: Record<string, string> = {}
    for (const issue of parsed.error.issues) fields[String(issue.path[0])] ??= issue.message
    return json({ error: 'Some fields need another look.', fields }, 422)
  }
  const f = parsed.data
  const hash = ipHash(req)

  // An application stores the machine as its topic, the first test as its message, and the rest as details.
  // Optional apply fields arrive as '' and are stored as null: the table's length checks pass on null.
  const { data, error } = await supabase().rpc('submit_form', {
    p_kind: f.kind,
    p_email: f.email,
    p_ip_hash: hash,
    p_name: f.kind === 'updates' ? null : f.name || null,
    p_topic: f.kind === 'updates' ? null : f.kind === 'apply' ? f.machine : f.topic,
    p_message: f.kind === 'updates' ? null : f.kind === 'apply' ? f.first_test || null : f.message,
    p_details: f.kind === 'apply' ? { stack: f.stack || null, handle: f.handle || null } : null,
  })
  if (error) {
    if (error.message.includes('rate_limited')) return json({ error: 'Too many messages from this connection or address. Try again later.' }, 429)
    if (error.message.includes('busy')) return json({ error: 'We are getting a lot of messages right now. Try again in an hour.' }, 503)
    console.error('forms: submit failed', error.message)
    return json({ error: 'That did not go through on our side. Try again in a minute.' }, 500)
  }

  const emailed = emailEnabled()
  try {
    if (f.kind === 'updates') {
      const result = String(data)
      if (result === 'already_subscribed') return json({ ok: true, emailed: false, message: 'That address is already on the list.' })
      // A confirmation went to this address within the hour (or three today): send nothing more.
      if (result === 'pending') return json({ ok: true, emailed: false, message: 'We already sent a confirmation. Check your inbox and spam folder.' })
      await sendEmail({
        to: f.email,
        subject: 'Confirm Kepler release notes',
        text: `Confirm that you want one email per Kepler release:\n${SITE_URL}/updates/confirm?token=${result}\n\nIf you did not ask for this, ignore this email and nothing will be sent.\n\nUnsubscribe at any time: ${SITE_URL}/updates/unsubscribe?token=${result}\n\nKyros Labs`,
      })
      return json({ ok: true, emailed, message: emailed ? 'Check your inbox to confirm.' : 'Saved. A confirmation email will follow before anything is sent.' })
    }
    if (f.kind === 'apply' && String(data) === 'already_applied') {
      return json({ ok: true, emailed: false, message: 'already_applied' })
    }
    const { notify, autoReply } = buildEmails(f, SITE_URL)
    const to = process.env.NOTIFY_EMAIL
    if (to) await sendEmail({ ...notify, to })
    // 'ok_quiet': this address already had three auto-replies today, so it gets no more.
    if (String(data) !== 'ok_quiet') await sendEmail(autoReply)
  } catch (err) {
    // The submission is stored; a failed email must not lose it or fail the form.
    console.error('forms: email failed', (err as Error).message)
  }
  return json({ ok: true, emailed })
}
