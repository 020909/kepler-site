'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { STILLS } from '@/content/stills'
import { Container, SimBadge, Statement } from '@/components/site/primitives'
import { cn } from '@/lib/utils'

const STEPS = [
  { still: STILLS.dataFlagged, title: 'Ranked worst first', body: 'Open a folder and Kepler reads it where it is. Six data quality checks run over the episodes in view: idle time, a frozen joint, jerky or shaky motion, dropped frames and clipped commands. Each flag names the check, what it found and how long it lasted.' },
  { still: STILLS.visualise, title: 'The second it goes wrong', body: 'Open one and you get the joint traces, the camera frame and a scrubber, so the moment it goes wrong is a position on a timeline rather than a paragraph in a log.' },
  { still: STILLS.visualiseCamera, title: 'As it was recorded', body: 'ROS 2 bags, HDF5, RLDS, Zarr and LeRobot open as they are: joints found by name or topic, cameras shown as stored, nothing converted first.' },
  { still: STILLS.dataZarr, title: 'A new version without the flagged', body: 'Leave the flagged episodes out of a new version of the dataset and compare the two versions.' },
]

/** Pinned walk-through: the frame stays while the steps scroll past it. */
export function FigDataset() {
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section id="dataset" className="relative bg-void py-16 md:py-32">
      <Container>
        <div className="max-w-3xl">
          <Statement lead="Your dataset, worst first." rest="The second it goes wrong is a position on a timeline." />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {STEPS.map((s, i) => (
              <div key={s.title} data-step={i} ref={(el) => { refs.current[i] = el }} className="flex min-h-[46vh] flex-col justify-center border-t border-hairline py-8 lg:min-h-[62vh]">
                <p className={cn('font-mono text-[11px] tracking-[0.08em] uppercase tabular transition-colors duration-300', active === i ? 'text-ink' : 'text-mute')}>
                  Fig. 02.{i + 1}
                </p>
                <h3 className={cn('mt-3 text-title transition-colors duration-300', active === i ? 'text-ink' : 'text-mute')}>{s.title}</h3>
                <p className="mt-3 text-body">{s.body}</p>
                {/* On small screens the frame is not pinned: show each still in the flow. */}
                <figure className="mt-6 lg:hidden">
                  <div className="relative overflow-hidden rounded-[6px] border border-hairline-strong">
                    <Image src={s.still.src} alt={s.still.alt} width={s.still.width} height={s.still.height} sizes="100vw" className="h-auto w-full" />
                    <SimBadge className="absolute bottom-3 right-3" />
                  </div>
                  <figcaption className="mt-3 text-[13px] text-mute">{s.still.caption}</figcaption>
                </figure>
              </div>
            ))}
          </div>

          <div className="hidden lg:col-span-8 lg:block">
            <figure className="sticky top-[calc(50vh-280px)]">
              <div className="relative aspect-[1440/900] overflow-hidden rounded-[6px] border border-hairline-strong bg-surface">
                {STEPS.map((s, i) => (
                  <Image key={s.still.src} src={s.still.src} alt={active === i ? s.still.alt : ''} aria-hidden={active !== i} width={s.still.width} height={s.still.height} sizes="(min-width: 1200px) 760px, 66vw"
                    className={cn('absolute inset-0 size-full object-cover object-left-top transition-[opacity,filter] duration-500 ease-out-expo', active === i ? 'opacity-100 blur-0' : 'opacity-0 blur-[2px]')} />
                ))}
                <SimBadge className="absolute bottom-3 right-3" />
              </div>
              <figcaption className="mt-4 text-[13px] text-mute" aria-live="polite">{STEPS[active].still.caption}</figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </section>
  )
}
