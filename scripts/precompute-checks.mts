/**
 * Precompute /check reports for the most downloaded LeRobot datasets on the Hub, with the same code
 * the page runs live, so datasets too large for a browser tab still get an instant report.
 *
 *   NODE_OPTIONS=--max-old-space-size=10000 npx tsx scripts/precompute-checks.mts [limit] [maxFrames]
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { checkDataset, loadInfo } from '../lib/check/hub'
import { toReport, type Report } from '../lib/check/report'

const limit = Number(process.argv[2] ?? 60)
const maxFrames = Number(process.argv[3] ?? 4_000_000)
const dir = path.join(import.meta.dirname, '../content/check/reports')
await mkdir(dir, { recursive: true })

const list = (await (await fetch(`https://huggingface.co/api/datasets?filter=LeRobot&sort=downloads&direction=-1&limit=${limit}`)).json()) as { id: string; downloads: number }[]
const indexPath = path.join(dir, '../index.json')
const index: Record<string, unknown>[] = JSON.parse(await readFile(indexPath, 'utf8').catch(() => '[]'))
// Resume: datasets already in the index are kept; SKIP lists ones that do not fit in memory here.
const skip = new Set((process.env.SKIP ?? '').split(',').filter(Boolean))
for (const { id, downloads } of list) {
  if (process.env.ONLY && !process.env.ONLY.split(',').includes(id)) continue
  if (skip.has(id) || (!process.env.FORCE && index.some((r) => r.repo === id))) continue
  const file = path.join(dir, `${id.replace('/', '__')}.json`)
  try {
    const info = await loadInfo(id)
    if (info.totalFrames > maxFrames) { console.log(`skip ${id}: ${info.totalFrames} frames`); continue }
    const full = await checkDataset(id, { unlimited: true, sample: 600 })
    const report: Report = toReport(full, 'precomputed')
    await writeFile(file, JSON.stringify(report))
    const row = { repo: id, downloads, episodes: report.checkedEpisodes, flagged: report.flagged.length, counts: report.counts, checkedAt: report.checkedAt }
    const at = index.findIndex((r) => r.repo === id)
    if (at >= 0) index[at] = row; else index.push(row)
    await writeFile(indexPath, JSON.stringify(index, null, 1))
    console.log(`ok ${id}: ${report.flagged.length}/${report.checkedEpisodes} flagged in ${full.ms} ms`)
  } catch (error) {
    console.log(`fail ${id}: ${(error as Error).message}`)
  }
  // Stay well under the Hub's 3,000 resolver requests per 5 minutes per IP.
  await new Promise((resolve) => setTimeout(resolve, 20_000))
}
