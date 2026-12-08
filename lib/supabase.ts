import 'server-only'
import { createClient } from '@supabase/supabase-js'

/**
 * Server client for the form RPCs. Uses SUPABASE_SERVICE_ROLE_KEY when it is set, which lets the
 * pending migration revoke anon access to the functions entirely; until then the anon key is used
 * and the tables stay RLS-locked behind security-definer functions.
 */
export function supabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) throw new Error('Supabase is not configured')
  return createClient(url, key, { auth: { persistSession: false } })
}
