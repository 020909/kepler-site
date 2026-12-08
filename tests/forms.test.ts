import { describe, it, expect } from 'vitest'
import { formSchema, isBot } from '@/lib/forms'

const contact = { kind: 'contact', name: 'Ada', email: 'Ada@Example.com ', topic: 'Beta', message: 'Hello' }

describe('form schema', () => {
  it('accepts a valid contact and normalises the email', () => {
    const r = formSchema.safeParse(contact)
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.email).toBe('ada@example.com')
  })
  it('accepts careers and updates', () => {
    expect(formSchema.safeParse({ kind: 'careers', name: 'A', email: 'a@b.co', topic: 'founding-engineer', message: 'I built x' }).success).toBe(true)
    expect(formSchema.safeParse({ kind: 'updates', email: 'a@b.co' }).success).toBe(true)
  })
  it('rejects missing fields, bad email, unknown topic and oversized input', () => {
    expect(formSchema.safeParse({ ...contact, name: '' }).success).toBe(false)
    expect(formSchema.safeParse({ ...contact, email: 'not-an-email' }).success).toBe(false)
    expect(formSchema.safeParse({ ...contact, topic: 'Spam' }).success).toBe(false)
    expect(formSchema.safeParse({ ...contact, message: 'x'.repeat(5001) }).success).toBe(false)
    expect(formSchema.safeParse({ ...contact, name: 'x'.repeat(121) }).success).toBe(false)
    expect(formSchema.safeParse({ kind: 'waitlist', email: 'a@b.co' }).success).toBe(false)
  })
  it('spots the honeypot', () => {
    expect(isBot({ ...contact, company_website: 'http://spam' })).toBe(true)
    expect(isBot({ ...contact, company_website: '' })).toBe(false)
    expect(isBot(contact)).toBe(false)
  })
  it('accepts a Cohort 1 application and rejects bad machine, stack or long answers', () => {
    const apply = { kind: 'apply', name: 'Ada', email: 'a@b.co', machine: 'Mac, Intel', stack: 'LeRobot', handle: '', first_test: 'PushT diffusion' }
    expect(formSchema.safeParse(apply).success).toBe(true)
    expect(formSchema.safeParse({ ...apply, handle: undefined }).success).toBe(true)
    expect(formSchema.safeParse({ ...apply, machine: 'Windows' }).success).toBe(false)
    expect(formSchema.safeParse({ ...apply, stack: '' }).success).toBe(false)
    expect(formSchema.safeParse({ ...apply, first_test: '' }).success).toBe(false)
    expect(formSchema.safeParse({ ...apply, first_test: 'x'.repeat(501) }).success).toBe(false)
    expect(formSchema.safeParse({ ...apply, handle: 'x'.repeat(81) }).success).toBe(false)
  })
})
