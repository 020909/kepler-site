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
    const name = oneLine(f.name ?? '') || 'No name'
    const windows = f.machine.startsWith('Windows')
    return {
      notify: {
        replyTo: f.email,
        subject: `[Beta download] ${name} · ${oneLine(f.machine)}${f.stack ? ` · ${oneLine(f.stack)}` : ''}`,
        text: `${name} <${f.email}>\nMachine: ${oneLine(f.machine)}\nStack: ${oneLine(f.stack ?? '') || 'not given'}\nHandle: ${oneLine(f.handle ?? '') || 'none'}\n\nFirst test:\n${f.first_test || 'not given'}`,
      },
      autoReply: {
        to: f.email,
        subject: windows ? 'Kepler: we will tell you when Windows is ready' : 'Your Kepler beta download',
        text: windows
          ? `Kepler runs on macOS and Linux x64 today. There is no Windows build yet; we will email you once if that changes.\n\nIf you did not ask for this, ignore this email.\n\nKyros Labs · ${siteUrl}`
          : `Here is the Kepler beta for macOS and Linux x64, free during the beta:\n${siteUrl}/download\n\nPoint it at your own dataset first. If it finds something, or misses something it should have caught, reply to this email. A person reads every reply.\n\nIf you did not ask for this, ignore this email.\n\nKyros Labs · ${siteUrl}`,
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
