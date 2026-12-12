import { ogImage, ogSize, ogContentType } from '@/lib/og'
import { precomputedReport, repoOf } from '@/lib/check/precomputed'

export const alt = 'Kepler data quality report for a LeRobot dataset'
export const size = ogSize
export const contentType = ogContentType

export default async function Image({ params }: { params: Promise<{ org: string; name: string }> }) {
  const repo = repoOf(await params)
  const report = await precomputedReport(repo)
  if (!report) return ogImage({ title: `Is ${repo} broken?`, subtitle: 'Check any LeRobot dataset for dead sensors and bad episodes, free, in your browser.', label: 'kyroslabs.tech/check' })
  const flagged = report.flagged.length
  const dead = report.counts['dead-sensor']
  const title = flagged === 0 ? `${report.checkedEpisodes.toLocaleString('en-US')} episodes, nothing flagged` : `${flagged.toLocaleString('en-US')} of ${report.checkedEpisodes.toLocaleString('en-US')} episodes flagged`
  const subtitle = dead > 0 ? `${repo}: ${dead} episodes with a dead sensor.` : repo
  return ogImage({ title, subtitle, label: 'Checked with Kepler · kyroslabs.tech/check' })
}
