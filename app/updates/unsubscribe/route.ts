import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get('token') ?? ''
  let ok = false
  if (/^[0-9a-f-]{36}$/i.test(token)) {
    const { data, error } = await supabase().rpc('unsubscribe_update', { p_token: token })
    ok = !error && data === true
  }
  return NextResponse.redirect(new URL(`/changelog?updates=${ok ? 'unsubscribed' : 'invalid'}`, req.url), 303)
}
