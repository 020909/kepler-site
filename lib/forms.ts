import { z } from 'zod'

export const TOPICS = ['Beta', 'Research', 'Careers', 'Press', 'Privacy', 'Security', 'Other'] as const

const email = z.string().trim().toLowerCase().max(254).email('Enter a valid email address.')
const honeypot = z.string().max(0).optional().or(z.literal(''))

export const contactSchema = z.object({
  kind: z.literal('contact'),
  name: z.string().trim().min(1, 'Tell us your name.').max(120),
  email,
  topic: z.enum(TOPICS),
  message: z.string().trim().min(1, 'Write a message.').max(5000, 'Keep it under 5,000 characters.'),
  company_website: honeypot,
})

export const careersSchema = z.object({
  kind: z.literal('careers'),
  name: z.string().trim().min(1, 'Tell us your name.').max(120),
  email,
  topic: z.string().trim().max(80),
  message: z.string().trim().min(1, 'Tell us what you have built.').max(5000, 'Keep it under 5,000 characters.'),
  company_website: honeypot,
})

export const updatesSchema = z.object({
  kind: z.literal('updates'),
  email,
  company_website: honeypot,
})

export const formSchema = z.discriminatedUnion('kind', [contactSchema, careersSchema, updatesSchema])
export type FormInput = z.infer<typeof formSchema>

/** A filled honeypot means a bot. The route answers it like a success and stores nothing. */
export function isBot(raw: unknown): boolean {
  return typeof raw === 'object' && raw !== null && typeof (raw as Record<string, unknown>).company_website === 'string' && (raw as Record<string, string>).company_website.length > 0
}
