import Link from 'next/link'
import BackLink from '@/components/BackLink'

export const metadata = {
  title: 'Blog: Kepler',
}

const posts = [
  {
    slug: 'where-physical-ai-actually-works',
    date: 'November 2026',
    title: 'Where Physical AI Actually Works',
    excerpt:
      'Physical AI works where the physics is low dimensional, the domain is narrow, and success is measured over millions of real trials. It fails everywhere else. That line explains almost every result in the field.',
  },
  {
    slug: 'a-robot-beats-a-worker-at-68-hours-a-week',
    date: 'November 2026',
    title: 'A Robot Beats a Worker at 68 Hours a Week',
    excerpt:
      "A robot's cost per hour is its annual charge divided by the hours it runs. That ratio, not capability, decides which industries convert, and it explains the deployment record better than any demo.",
  },
  {
    slug: 'the-measurement-problem',
    date: 'November 2026',
    title: 'The Measurement Problem',
    excerpt: 'A robot arm was off by 17.5 degrees at the wrist for two weeks and every tool in the toolchain reported success.',
  },
  {
    slug: 'what-lerobot-got-right',
    date: 'November 2026',
    title: 'What LeRobot got right',
    excerpt: 'A genuine appreciation for what the HuggingFace LeRobot project changed about robot learning, and where the work continues.',
  },
  {
    slug: 'sim-to-real-is-a-data-problem',
    date: 'November 2026',
    title: 'Sim to real is a data problem, not a physics problem',
    excerpt: 'Most sim to real failure has nothing to do with physics accuracy. It is about what data you collected and how you labeled failure.',
  },
  {
    slug: 'why-five-tools',
    date: 'November 2026',
    title: 'Why five tools',
    excerpt: 'On why the robot learning stack is so fragmented and what that costs engineers every single day.',
  },
]

export default function Blog() {
  return (
    <div className="mx-auto w-full max-w-page px-6 pt-20 pb-24 sm:px-12 md:pt-24">
      <BackLink />
      <h1 className="max-w-content text-display font-normal text-ink">Blog</h1>

      <div className="mt-20 max-w-content">
        {posts.map((post) => (
          <div key={post.slug} className="border-t border-hairline py-8">
            <p className="text-label font-semibold uppercase text-muted">{post.date}</p>
            <h2 className="mt-3 text-heading font-semibold text-ink">
              <Link
                href={`/blog/${post.slug}`}
                className="transition-colors hover:text-accent"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 text-lede text-muted">{post.excerpt}</p>
            <p className="mt-5">
              <Link
                href={`/blog/${post.slug}`}
                className="text-nav font-medium text-muted transition-colors hover:text-ink"
              >
                Read →
              </Link>
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
