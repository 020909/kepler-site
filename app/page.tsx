import { Hero } from '@/components/home/Hero'
import { Reads } from '@/components/home/Reads'
import { FigCompare } from '@/components/home/FigCompare'
import { FigDataset } from '@/components/home/FigDataset'
import { FigSigned } from '@/components/home/FigSigned'
import { Mosaic } from '@/components/home/Mosaic'
import { Runs } from '@/components/home/Runs'
import { Limits } from '@/components/home/Limits'
import { ChangelogStrip, ResearchStrip } from '@/components/home/Strips'
import { Close } from '@/components/home/Close'

export default function Home() {
  return (
    <>
      <Hero />
      <Reads />
      <FigCompare />
      <FigDataset />
      <FigSigned />
      <Mosaic />
      <Runs />
      <Limits />
      <ChangelogStrip />
      <ResearchStrip />
      <Close />
    </>
  )
}
