import type { FormInput } from '@/lib/forms'

type Mail = { to: string; subject: string; text: string; replyTo?: string }
type Submission = Exclude<FormInput, { kind: 'updates' }>

const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 120)

/**
 * The two emails a contact or careers submission sends. The auto-reply goes to an address
 * nobody has verified, so it never repeats the visitor's name or message: it cannot be used
 * to send someone else's text from our domain.
 */
export function buildEmails(f: Submission, siteUrl: string): { notify: Omit<Mail, 'to'>; autoReply: Mail } {
  return {
    notify: {
      replyTo: f.email,
      subject: `[${f.kind === 'careers' ? 'Careers' : oneLine(f.topic)}] ${oneLine(f.name)}`,
      text: `${oneLine(f.name)} <${f.email}>\nKind: ${f.kind}\nTopic: ${oneLine(f.topic)}\n\n${f.message}`,
    },
    autoReply: {
      to: f.email,
      subject: f.kind === 'careers' ? 'Kyros Labs received your application' : 'Kyros Labs received your message',
      text: `Your ${f.kind === 'careers' ? 'application' : 'message'} reached Kyros Labs. A person reads every one and replies from their own address.\n\nIf you did not send anything, ignore this email.\n\nKyros Labs · ${siteUrl}`,
    },
  }
}
