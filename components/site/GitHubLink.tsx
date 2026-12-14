'use client'

import { useEffect, useState } from 'react'
import { GITHUB_REPO, GITHUB_URL } from '@/lib/site'
import { cn } from '@/lib/utils'

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

const CACHE_KEY = 'kepler-github-stars'

// The star count comes from GitHub's public API in the browser; if it fails the button still works without a number.
function useStars() {
  const [stars, setStars] = useState<number | null>(null)
  useEffect(() => {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached !== null) {
      setStars(Number(cached))
      return
    }
    let live = true
    fetch(`https://api.github.com/repos/${GITHUB_REPO}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { stargazers_count?: number } | null) => {
        if (!live || typeof d?.stargazers_count !== 'number') return
        sessionStorage.setItem(CACHE_KEY, String(d.stargazers_count))
        setStars(d.stargazers_count)
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])
  return stars
}

function format(n: number) {
  return n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : String(n)
}

export function GitHubStarButton({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const stars = useStars()
  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={stars === null ? 'Star Kepler on GitHub' : `Star Kepler on GitHub, ${stars} stars`}
      style={style}
      className={cn(
        'inline-flex h-8 items-center gap-2 rounded-full border border-hairline-strong px-3 text-[13px] font-medium text-ink transition-[background-color,border-color] duration-[140ms] ease-snap hover:border-white/25 hover:bg-white/[0.04]',
        className,
      )}
    >
      <GitHubMark className="size-4" />
      <span>Star</span>
      {stars !== null ? <span className="font-mono tabular text-mute">{format(stars)}</span> : null}
    </a>
  )
}
