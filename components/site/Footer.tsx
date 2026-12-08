import Link from 'next/link'
import { FOOTER } from '@/lib/site'
import { release } from '@/lib/releases'
import { UpdatesForm } from '@/components/site/UpdatesForm'
import { Logo } from '@/components/site/Logo'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-void">
      <div className="mx-auto max-w-content px-5 pt-20 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
          <div>
            <Logo />
            <UpdatesForm className="mt-8" />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER.map((col) => (
              <div key={col.title}>
                <h2 className="text-[13px] font-medium text-ink">{col.title}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-[13px] text-mute transition-colors duration-[140ms] ease-snap hover:text-ink">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-2 border-t border-hairline py-6 text-[12px] text-mute sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono tabular">
            Kepler {release.version} · macOS {release.minMacOS.replace(/\.0$/, '')}+ · Apple Silicon and Intel
          </p>
          <p>© 2026 Kyros Labs</p>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none px-3 pb-3 md:px-6 md:pb-6">
        <p className="text-center text-[23vw] font-semibold leading-none tracking-[-0.065em] text-ink/[0.06] [text-box:trim-both_cap_alphabetic]">
          KEPLER
        </p>
      </div>
    </footer>
  )
}
