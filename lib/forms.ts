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

/** Cohort 1 private beta application. Cohort 1 is macOS and Linux x64; Windows is not built, so it is noted for later. */
export const MACHINES = ['Mac, Apple Silicon (M1–M4)', 'Mac, Intel', 'Ubuntu or Linux x64', 'Windows or other (later)'] as const
export const STACKS = ['LeRobot', 'ROS 2', 'openpi / Diffusion Policy', 'Isaac Lab / GR00T', 'MuJoCo / ManiSkill', 'Other'] as const

export const applySchema = z.object({
  kind: z.literal('apply'),
  name: z.string().trim().min(1, 'Tell us your name.').max(120),
  email,
  machine: z.enum(MACHINES, { message: 'Pick the machine you will run it on.' }),
  stack: z.enum(STACKS, { message: 'Pick your main stack.' }),
  handle: z.string().trim().max(80, 'Keep it under 80 characters.').optional().or(z.literal('')),
  first_test: z.string().trim().min(1, 'Tell us what you will test first.').max(500, 'Keep it under 500 characters.'),
  company_website: honeypot,
})

export const updatesSchema = z.object({
  kind: z.literal('updates'),
  email,
  company_website: honeypot,
})

export const formSchema = z.discriminatedUnion('kind', [contactSchema, careersSchema, applySchema, updatesSchema])
export type FormInput = z.infer<typeof formSchema>

/** A filled honeypot means a bot. The route answers it like a success and stores nothing. */
export function isBot(raw: unknown): boolean {
  return typeof raw === 'object' && raw !== null && typeof (raw as Record<string, unknown>).company_website === 'string' && (raw as Record<string, string>).company_website.length > 0
}
