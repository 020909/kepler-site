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
  if (f.kind === 'apply') {
    return {
      notify: {
        replyTo: f.email,
        subject: `[Cohort 1] ${oneLine(f.name)} · ${oneLine(f.machine)} · ${oneLine(f.stack)}`,
        text: `${oneLine(f.name)} <${f.email}>\nMachine: ${oneLine(f.machine)}\nStack: ${oneLine(f.stack)}\nHandle: ${oneLine(f.handle ?? '') || 'none'}\n\nFirst test:\n${f.first_test}`,
      },
      autoReply: {
        to: f.email,
        subject: 'You are on the Kepler Cohort 1 list',
        text: `You are on the Kepler Cohort 1 list. We onboard macOS testers (Apple Silicon and Intel) in small batches and will email your private download link when your slot opens. Linux applicants are noted for Cohort 2.\n\nIf you did not apply, ignore this email.\n\nKyros Labs · ${siteUrl}`,
      },
    }
  }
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
