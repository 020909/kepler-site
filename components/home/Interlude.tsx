import { BackgroundVideo } from '@/components/site/BackgroundVideo'

/** One statement over a full-bleed clip (SpaceX-style). */
export function Interlude() {
  return (
    <section className="relative isolate flex min-h-[86svh] items-end overflow-hidden bg-void">
      <BackgroundVideo name="g1" label="A humanoid robot in silhouette, rendered in MuJoCo, slowly raises an arm" className="-z-20" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-void via-void/40 to-void/30" />
      <div className="mx-auto w-full max-w-bleed px-5 pb-16 md:px-10 md:pb-24">
        <p className="max-w-[820px] text-[34px] font-medium leading-[1.08] tracking-[-0.03em] md:text-[56px]">
          Every result carries its evidence. <span className="text-mute">Every screen says simulation only.</span>
        </p>
      </div>
    </section>
  )
}
