import { ArrowRightIcon } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import type { Still } from '@/content/stills'
import { Reveal } from '@/components/site/Reveal'
import { cn } from '@/lib/utils'

export function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-content px-6 md:px-12 xl:px-16', className)}>{children}</div>
}

export function Section({ children, className, id, tone = 'canvas', ...rest }: { children: React.ReactNode; className?: string; id?: string; tone?: 'canvas' | 'void' | 'sheet' } & React.HTMLAttributes<HTMLElement>) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-16 md:py-24',
        tone === 'void' && 'bg-void',
        tone === 'canvas' && 'bg-canvas',
        tone === 'sheet' && 'sheet bg-sheet text-sheet-mute [&_h2]:text-sheet-ink [&_h3]:text-sheet-ink',
        className,
      )}
      {...rest}
    >
      {children}
    </section>
  )
}

/** Two-tone statement: the claim in ink, the rest in mute (1X's "NEO Home Robot"). */
export function Statement({ lead, rest, as: Tag = 'h2', className }: { lead: string; rest?: string; as?: 'h1' | 'h2' | 'h3'; className?: string }) {
  return (
    <Tag className={cn('text-[30px] leading-[1.12] tracking-[-0.02em] md:text-section', className)}>
      {lead}
      {rest && <span className="text-mute"> {rest}</span>}
    </Tag>
  )
}

export function SimBadge({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 rounded-full border border-hairline-strong bg-void/70 px-2.5 font-mono text-[10.5px] tracking-[0.06em] text-charcoal uppercase backdrop-blur-sm', className)}>
      <span className="size-1.5 rounded-full bg-mute" aria-hidden />
      Simulation only
    </span>
  )
}

/** A real product screen with its caption and the Simulation only badge the app prints. */
export function Shot({ still, fig, priority, className, sizes = '(min-width: 1200px) 1120px, 100vw', badge = 'bottom-right' }: { still: Still; fig?: string; priority?: boolean; className?: string; sizes?: string; badge?: 'bottom-right' | 'top-right' }) {
  return (
    <figure className={cn('group', className)}>
      <Reveal media className="relative overflow-hidden rounded-[6px] border border-hairline-strong bg-surface">
        <Image src={still.src} alt={still.alt} width={still.width} height={still.height} sizes={sizes} priority={priority} className="h-auto w-full" />
        <SimBadge className={cn('absolute right-3', badge === 'top-right' ? 'top-3' : 'bottom-3')} />
      </Reveal>
      <figcaption className="mt-4 flex gap-4 text-[13px] leading-relaxed text-mute">
        {fig && <span className="shrink-0 font-mono text-[11px] tracking-[0.06em] uppercase tabular text-mute pt-px">{fig}</span>}
        <span>{still.caption}</span>
      </figcaption>
    </figure>
  )
}

/** SpaceX-style spec rows: label left, value right, hairline between. */
export function SpecTable({ rows, className, caption }: { rows: { label: string; value: React.ReactNode }[]; className?: string; caption?: string }) {
  return (
    <table className={cn('w-full border-collapse text-[14px]', className)}>
      {caption && <caption className="sr-only">{caption}</caption>}
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-t border-hairline last:border-b">
            <th scope="row" className="py-3.5 pr-6 text-left align-top font-mono text-[11px] font-medium tracking-[0.08em] text-mute uppercase">{r.label}</th>
            <td className="py-3.5 text-right align-top text-ink tabular">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function PageHeader({ title, lede, children, className }: { title: string; lede?: string; children?: React.ReactNode; className?: string }) {
  return (
    <header className={cn('pb-12 pt-36 md:pb-16 md:pt-44', className)}>
      <Container>
        <h1 className="display max-w-[18ch] text-[40px] text-ink md:text-[72px]">{title.replace(/\.$/, "")}</h1>
        {lede && <p className="mt-5 max-w-2xl text-lede text-body">{lede}</p>}
        {children}
      </Container>
    </header>
  )
}

/** Grok-style section head: a short rule and label, a caps heading, one line of support. */
export function SectionHead({ label, title, body, className, align = 'left', link }: { label: string; title: React.ReactNode; body?: string; className?: string; align?: 'left' | 'center'; link?: { href: string; label: string } }) {
  return (
    <div className={cn(align === 'center' && 'mx-auto text-center', className)}>
      <p className="text-[13px] font-medium tracking-[0.06em] text-mute uppercase">{label}</p>
      <h2 className="display mt-5 max-w-[16ch] text-[34px] text-ink md:text-[52px]" style={align === 'center' ? { marginInline: 'auto' } : undefined}>{typeof title === 'string' ? title.replace(/\.$/, '') : title}</h2>
      {body && <p className={cn('mt-5 max-w-[520px] text-[17px] leading-relaxed text-mute', align === 'center' && 'mx-auto')}>{body}</p>}
      {link && (
        <Link href={link.href} className="group mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-ink">
          {link.label}
          <ArrowRightIcon aria-hidden className="size-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  )
}
