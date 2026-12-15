import type { Metadata } from 'next'
import { Checker } from '@/components/check/Checker'
import { CheckClose, CheckedTable } from '@/components/check/CheckedTable'
import { checkedIndex } from '@/lib/check/precomputed'

export const metadata: Metadata = {
  title: 'Check a robot dataset for dead sensors and bad episodes',
  description: 'Paste any public LeRobot dataset from Hugging Face. Kepler checks every episode for dead sensors, aborted takes, dropped frames and clipped commands, free, in your browser.',
  alternates: { canonical: '/check' },
}

export default async function CheckPage() {
  const rows = await checkedIndex()
  return (
    <>
      <Checker />
      <CheckedTable rows={rows} />
      <CheckClose />
    </>
  )
}
