import changelog from '@/content/changelog.json'
import { rss } from '@/lib/rss'

export function GET() {
  return rss({
    title: 'Kepler changelog',
    path: '/changelog',
    description: 'Every Kepler release.',
    items: changelog.map((r) => ({
      title: `Kepler ${r.version}`,
      link: `/changelog#${r.version}`,
      date: new Date(`${r.date} 12:00 UTC`),
      description: r.lines.join(' '),
    })),
  })
}
