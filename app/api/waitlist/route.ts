import { NextRequest, NextResponse } from 'next/server'
import { readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

const WAITLIST_FILE = join(process.cwd(), 'data', 'waitlist.json')

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json()

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 })
    }

    const list: { email: string; timestamp: string }[] = JSON.parse(
      readFileSync(WAITLIST_FILE, 'utf-8')
    )

    if (list.some((entry) => entry.email === email)) {
      return NextResponse.json({ message: 'Already on the list' }, { status: 200 })
    }

    list.push({ email, timestamp: new Date().toISOString() })
    writeFileSync(WAITLIST_FILE, JSON.stringify(list, null, 2))

    return NextResponse.json({ message: 'Added to waitlist' }, { status: 200 })
  } catch (err) {
    console.error('Waitlist error:', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
