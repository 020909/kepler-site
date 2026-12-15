import { timingSafeEqual } from 'node:crypto'
import { release } from '@/lib/releases'
import { GITHUB_REPO } from '@/lib/site'
import { supabase } from '@/lib/supabase'

/**
 * Daily traction snapshot, run by the `traction` schedule in vercel.json.
 * Saves running totals for installer downloads (every release of the releases repo) and the
 * source repo's stars and forks, so a day's numbers are that row minus the one before.
 * With GITHUB_TOKEN set it also fills GitHub's per-day repo views and clones, which GitHub
 * itself keeps for only 14 days.
 */

const json = (body: unknown, status = 200) => Response.json(body, { status })

function authorized(req: Request) {
  const secret = process.env.CRON_SECRET
  const got = req.headers.get('authorization') ?? ''
  const want = `Bearer ${secret}`
  return Boolean(secret) && got.length === want.length && timingSafeEqual(Buffer.from(got), Buffer.from(want))
}

async function gh<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { accept: 'application/vnd.github+json', 'user-agent': 'kyroslabs-traction' }
  if (process.env.GITHUB_TOKEN) headers.authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  const res = await fetch(`https://api.github.com/${path}`, { headers, cache: 'no-store' })
  if (!res.ok) throw new Error(`GitHub ${path}: ${res.status}`)
  return res.json() as Promise<T>
}

type GhRelease = { assets: { name: string; download_count: number }[] }
type GhTraffic = { timestamp: string; count: number; uniques: number }

/** Today's date in New York, where the business runs, as YYYY-MM-DD. */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York' }).format(new Date())

export async function GET(req: Request) {
  if (!authorized(req)) return new Response('Unauthorized', { status: 401 })

  const [releases, repo] = await Promise.all([
    gh<GhRelease[]>(`repos/${release.repo}/releases?per_page=100`),
    gh<{ stargazers_count: number; forks_count: number }>(`repos/${GITHUB_REPO}`),
  ])

  const byAsset: Record<string, number> = {}
  for (const r of releases)
    for (const a of r.assets)
      if (!a.name.endsWith('.sha256')) byAsset[a.name] = (byAsset[a.name] ?? 0) + a.download_count
  const downloadsTotal = Object.values(byAsset).reduce((s, n) => s + n, 0)

  const db = supabase()
  const day = today()
  const { error } = await db.from('traction_snapshots').upsert({
    day,
    taken_at: new Date().toISOString(),
    downloads_total: downloadsTotal,
    downloads_by_asset: byAsset,
    stars: repo.stargazers_count,
    forks: repo.forks_count,
  })
  if (error) {
    console.error('traction: save failed', error.message)
    return json({ error: 'save failed' }, 500)
  }

  // Repo traffic needs a token with push access to the repo. Each run rewrites GitHub's last 14 days
  // onto the rows that exist, so a missed run is filled in by the next one.
  let traffic = 'skipped: no GITHUB_TOKEN'
  if (process.env.GITHUB_TOKEN) {
    try {
      const [views, clones] = await Promise.all([
        gh<{ views: GhTraffic[] }>(`repos/${GITHUB_REPO}/traffic/views`),
        gh<{ clones: GhTraffic[] }>(`repos/${GITHUB_REPO}/traffic/clones`),
      ])
      const days = new Map<string, { repo_views?: number; repo_view_uniques?: number; repo_clones?: number; repo_clone_uniques?: number }>()
      for (const v of views.views) days.set(v.timestamp.slice(0, 10), { repo_views: v.count, repo_view_uniques: v.uniques })
      for (const c of clones.clones)
        days.set(c.timestamp.slice(0, 10), { ...days.get(c.timestamp.slice(0, 10)), repo_clones: c.count, repo_clone_uniques: c.uniques })
      for (const [d, fields] of days) await db.from('traction_snapshots').update(fields).eq('day', d)
      traffic = `${days.size} days`
    } catch (err) {
      traffic = `failed: ${(err as Error).message}`
      console.error('traction:', traffic)
    }
  }

  return json({ ok: true, day, downloadsTotal, stars: repo.stargazers_count, forks: repo.forks_count, traffic })
}
