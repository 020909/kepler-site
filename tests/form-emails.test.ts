import { describe, it, expect } from 'vitest'
import { buildEmails } from '@/lib/form-emails'

const base = { kind: 'contact' as const, name: 'Mallory\r\nBcc: x@evil.test', email: 'm@example.com', topic: 'Beta' as const, message: 'Buy cheap pills at http://spam.test' }

describe('form emails', () => {
  it('never echoes the visitor’s name or message back to the address they typed', () => {
    const { autoReply } = buildEmails(base, 'https://kyroslabs.tech')
    expect(autoReply.to).toBe('m@example.com')
    expect(autoReply.text).not.toContain('spam.test')
    expect(autoReply.text).not.toContain('Mallory')
    expect(autoReply.subject).not.toContain('Mallory')
  })
  it('strips line breaks from the name before it reaches a subject line', () => {
    const { notify } = buildEmails(base, 'https://kyroslabs.tech')
    expect(notify.subject).not.toMatch(/[\r\n]/)
    expect(notify.replyTo).toBe('m@example.com')
    expect(notify.text).toContain('spam.test')
  })
  it('a Cohort 1 auto-reply never echoes the applicant’s answers', () => {
    const apply = { kind: 'apply' as const, name: 'Mallory', email: 'm@example.com', machine: 'Mac, Intel' as const, stack: 'LeRobot' as const, handle: '@m', first_test: 'http://spam.test' }
    const { notify, autoReply } = buildEmails(apply, 'https://kyroslabs.tech')
    expect(autoReply.text).not.toContain('spam.test')
    expect(autoReply.text).not.toContain('Mallory')
    expect(autoReply.text).toContain('Cohort 1')
    expect(notify.subject).toContain('[Cohort 1]')
    expect(notify.text).toContain('spam.test')
  })
})
