import { Hero } from '@/components/home/Hero'
import { Reads } from '@/components/home/Reads'
import { Demo } from '@/components/home/Demo'
import { Models } from '@/components/home/Models'
import { Lanes } from '@/components/home/Lanes'
import { Verdict } from '@/components/home/Verdict'
import { Six } from '@/components/home/Six'
import { Integrations } from '@/components/home/Integrations'
import { Limits } from '@/components/home/Limits'
import { Updates } from '@/components/home/Updates'
import { Close } from '@/components/home/Close'

export default function Home() {
  return (
    <>
      <Hero />
      <Reads />
      <Demo />
      <Models />
      <Lanes />
      <Verdict />
      <Six />
      <Integrations />
      <Limits />
      <Updates />
      <Close />
    </>
  )
}
