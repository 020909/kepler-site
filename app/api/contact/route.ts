import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

const CONTACT_FILE = join(process.cwd(), 'data', 'contact.json')

export async function POST(req: NextRequest) {
  try {
    const { name, email, role, message } = await req.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const contacts: { name: string; email: string; role: string; message: string; timestamp: string }[] =
      JSON.parse(readFileSync(CONTACT_FILE, 'utf-8'))

    contacts.push({ name, email, role: role ?? '', message, timestamp: new Date().toISOString() })
    writeFileSync(CONTACT_FILE, JSON.stringify(contacts, null, 2))

    return NextResponse.json({ message: 'Contact saved' }, { status: 200 })
  } catch (err) {
    console.error('Contact error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
