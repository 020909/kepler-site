import 'server-only'
import { createClient } from '@supabase/supabase-js'

/** Anon client for the form RPCs. Tables are RLS-locked; only the security-definer functions are callable. */
export function supabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('Supabase is not configured')
  return createClient(url, key, { auth: { persistSession: false } })
}
