import 'server-only'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import type { Report } from './report'
import type { Problem } from './report'

export interface IndexRow {
  readonly repo: string
  readonly downloads: number
  readonly episodes: number
  readonly flagged: number
  readonly counts: Readonly<Record<Problem, number>>
  readonly checkedAt: string
}

const dir = path.join(process.cwd(), 'content/check')

export async function checkedIndex(): Promise<IndexRow[]> {
  'use cache'
  try {
    const rows = JSON.parse(await readFile(path.join(dir, 'index.json'), 'utf8')) as IndexRow[]
    return rows.filter((r) => r.episodes > 0).sort((a, b) => b.downloads - a.downloads)
  } catch {
    return []
  }
}

export async function precomputedReport(repo: string): Promise<Report | null> {
  'use cache'
  if (!/^[\w.-]+\/[\w.-]+$/.test(repo)) return null
  try {
    return JSON.parse(await readFile(path.join(dir, 'reports', `${repo.replace('/', '__')}.json`), 'utf8')) as Report
  } catch {
    return null
  }
}

export function repoOf({ org, name }: { org: string; name: string }): string {
  return `${decodeURIComponent(org)}/${decodeURIComponent(name)}`
}
