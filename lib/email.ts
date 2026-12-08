import 'server-only'

const FROM = 'Kepler <noreply@kyroslabs.tech>'

/** True once RESEND_API_KEY is set in the environment. Until then forms store and skip email. */
export const emailEnabled = () => Boolean(process.env.RESEND_API_KEY)

export async function sendEmail(msg: { to: string; subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY
  if (!key) return { skipped: true as const }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: [msg.to], subject: msg.subject, text: msg.text, ...(msg.replyTo ? { reply_to: [msg.replyTo] } : {}) }),
  })
  if (!res.ok) throw new Error(`resend ${res.status}: ${await res.text()}`)
  return { skipped: false as const }
}
