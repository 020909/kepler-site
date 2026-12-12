import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Checker } from '@/components/check/Checker'
import { CheckClose, CheckedTable } from '@/components/check/CheckedTable'
import { checkedIndex, precomputedReport, repoOf } from '@/lib/check/precomputed'

type Props = { params: Promise<{ org: string; name: string }> }

export async function generateStaticParams() {
  const rows = (await checkedIndex()).map((row) => { const [org, name] = row.repo.split('/'); return { org: org!, name: name! } })
  // Cache Components needs at least one prerendered value; any other dataset resolves on first visit.
  return rows.length > 0 ? rows : [{ org: 'lerobot', name: 'pusht' }]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const repo = repoOf(await params)
  const report = await precomputedReport(repo)
  const title = report
    ? report.flagged.length === 0
      ? `${repo}: no problems in ${report.checkedEpisodes.toLocaleString('en-US')} episodes`
      : `${repo}: ${report.flagged.length.toLocaleString('en-US')} of ${report.checkedEpisodes.toLocaleString('en-US')} episodes flagged`
    : `Check ${repo} for dead sensors and bad episodes`
  return {
    title,
    description: `Kepler's data quality report for the LeRobot dataset ${repo} on Hugging Face: dead sensors, aborted takes, dropped frames and clipped commands, episode by episode.`,
    alternates: { canonical: `/check/${repo}` },
  }
}

async function RepoChecker({ params }: Props) {
  const repo = repoOf(await params)
  const report = await precomputedReport(repo)
  return <Checker key={repo} initialRepo={repo} precomputed={report} />
}

export default async function CheckRepoPage({ params }: Props) {
  return (
    <>
      <Suspense fallback={<Checker />}>
        <RepoChecker params={params} />
      </Suspense>
      <CheckedTable rows={await checkedIndex()} current={repoOf(await params)} />
      <CheckClose />
    </>
  )
}
