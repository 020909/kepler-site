import Link from 'next/link'
import { FOOTER } from '@/lib/site'
import { release } from '@/lib/releases'
import { UpdatesForm } from '@/components/site/UpdatesForm'
import { Logo } from '@/components/site/Logo'
import { GitHubMark } from '@/components/site/GitHubLink'
import { GITHUB_URL } from '@/lib/site'
import { HeroRobot } from '@/components/hero/HeroRobot'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hairline bg-void">
      <HeroRobot fixed="drone" className="pointer-events-none mx-auto -mb-10 h-[280px] w-full max-w-[900px] md:h-[420px]" />
      <div className="mx-auto max-w-content px-6 pt-10 md:px-12 xl:px-16">
        <div className="grid gap-14 lg:grid-cols-[1fr_2fr]">
          <div>
            <Logo />
            <UpdatesForm className="mt-8" />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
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
            Kepler {release.version} · macOS {release.minMacOS.replace(/\.0$/, '')}+ · Linux x64
          </p>
          <div className="flex items-center gap-5">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors duration-[140ms] ease-snap hover:text-ink">
              <GitHubMark className="size-3.5" />
              GitHub
            </a>
            <p>© 2026 Kyros Labs</p>
          </div>
        </div>
      </div>

      {/* The wordmark is drawn as SVG: decorative, sized to the full width, outside the text contrast rules. */}
      <svg aria-hidden viewBox="0 0 1000 205" className="pointer-events-none mx-auto block w-full max-w-bleed select-none px-3 pb-3 md:px-6 md:pb-6">
        <text x="500" y="200" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs" className="fill-ink/[0.06] font-sans" style={{ fontSize: 268, fontWeight: 600, letterSpacing: '-0.06em' }}>
          KEPLER
        </text>
      </svg>
    </footer>
  )
}
