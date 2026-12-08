import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRightIcon } from 'lucide-react'
import { STILLS } from '@/content/stills'
import { Container, Section, Statement } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

export const STATIONS = [
  { id: 'data', name: 'Data', line: 'Every format, ranked worst first.', still: STILLS.dataZarr, span: 'md:col-span-7' },
  { id: 'evaluate', name: 'Evaluate', line: 'Same starts, an honest interval.', still: STILLS.wall, span: 'md:col-span-5' },
  { id: 'train', name: 'Train', line: 'Checkpoints watched for regressions.', still: STILLS.watch, span: 'md:col-span-5' },
  { id: 'replay', name: 'Replay', line: 'Joints and camera on one timeline.', still: STILLS.visualise, span: 'md:col-span-7' },
  { id: 'code', name: 'Code', line: 'Policy code and every config value.', still: STILLS.code, span: 'md:col-span-6' },
  { id: 'agents', name: 'Agent and MCP', line: 'Asks before it spends GPU time.', still: STILLS.agent, span: 'md:col-span-6' },
] as const

/** Anduril-style tiles: each station's real screen, linking to its section of /product. */
export function Mosaic() {
  return (
    <Section tone="void">
      <Container>
        <Statement lead="One app, six stations." rest="Each one is a screen from the build you download." className="max-w-3xl" />
        <ul className="mt-14 grid gap-3 md:grid-cols-12">
          {STATIONS.map((s) => (
            <li key={s.id} className={cn(s.span)}>
              <Link href={`/product#${s.id}`} className="group relative block aspect-[16/10] overflow-hidden rounded-[6px] border border-hairline-strong bg-surface">
                <Image src={s.still.src} alt="" width={s.still.width} height={s.still.height} sizes="(min-width: 768px) 60vw, 100vw"
                  className="absolute inset-0 size-full object-cover object-left-top opacity-70 transition-[opacity,transform] duration-500 ease-out-expo group-hover:scale-[1.015] group-hover:opacity-90" />
                <div aria-hidden className="absolute inset-0 bg-linear-to-t from-void via-void/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <h3 className="text-[20px] tracking-[-0.01em]">{s.name}</h3>
                    <p className="mt-1 text-[14px] text-body">{s.line}</p>
                  </div>
                  <ArrowUpRightIcon aria-hidden className="size-4 shrink-0 text-mute transition-colors duration-[140ms] group-hover:text-ink" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  )
}
