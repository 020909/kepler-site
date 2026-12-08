import Link from 'next/link'
import { ArrowLeftIcon } from 'lucide-react'
import type { Post } from '@/content/posts'
import { formatDate } from '@/content/posts'
import { DownloadButton } from '@/components/site/DownloadButton'
import { release } from '@/lib/releases'

/** A research post: dark title band, then the light reading sheet (Geist 18/30, 680px). */
export function PostLayout({ post, children }: { post: Post; children: React.ReactNode }) {
  return (
    <article>
      <header className="bg-canvas pb-14 pt-32 md:pb-20 md:pt-40">
        <div className="mx-auto max-w-[760px] px-6 md:px-12 xl:px-16">
          <Link href="/research" className="inline-flex items-center gap-1.5 text-[13px] text-mute transition-colors duration-[140ms] hover:text-ink">
            <ArrowLeftIcon className="size-3.5" aria-hidden /> Research
          </Link>
          <p className="mt-10 font-mono text-[11px] tracking-[0.08em] text-mute uppercase tabular">
            {post.category} · <time dateTime={post.published}>{formatDate(post.published)}</time> · {post.minutes} min read
          </p>
          <h1 className="mt-4 text-[36px] leading-[1.08] tracking-[-0.03em] md:text-[52px]">{post.title}</h1>
          <p className="mt-5 text-lede text-body">{post.excerpt}</p>
        </div>
      </header>
      <div className="sheet bg-sheet py-16 md:py-24">
        <div className="prose-post mx-auto max-w-[760px] px-6 md:px-12 xl:px-16">{children}</div>
        <aside className="mx-auto mt-20 max-w-[760px] px-6 md:px-12 xl:px-16">
          <div className="rounded-[6px] bg-canvas p-8 md:p-10">
            <p className="text-[22px] leading-snug tracking-[-0.015em] text-ink">Kepler tests robot models fairly, catches the bad episodes and proves what changed.</p>
            <p className="mt-3 text-[15px] text-body">A Mac app, free during beta. Simulation only.</p>
            <DownloadButton assets={release.assets} className="mt-8" />
          </div>
        </aside>
      </div>
    </article>
  )
}
