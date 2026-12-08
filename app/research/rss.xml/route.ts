import { POSTS } from '@/content/posts'
import { rss } from '@/lib/rss'

export function GET() {
  return rss({
    title: 'Kyros Labs research',
    path: '/research',
    description: 'Essays and field notes on measuring robot learning honestly.',
    items: POSTS.map((p) => ({ title: p.title, link: `/research/${p.slug}`, date: new Date(`${p.published}T12:00:00Z`), description: p.excerpt })),
  })
}
