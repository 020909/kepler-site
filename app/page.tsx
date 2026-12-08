import { Hero } from '@/components/home/Hero'
import { Reads } from '@/components/home/Reads'
import { Demo } from '@/components/home/Demo'
import { Interlude } from '@/components/home/Interlude'
import { Capabilities } from '@/components/home/Capabilities'
import { Runs } from '@/components/home/Runs'
import { Limits } from '@/components/home/Limits'
import { Close } from '@/components/home/Close'

export default function Home() {
  return (
    <>
      <Hero />
      <Reads />
      <Demo />
      <Interlude />
      <Capabilities />
      <Runs />
      <Limits />
      <Close />
    </>
  )
}
