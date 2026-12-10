// Research posts. `published` is the date each post first went live (its first commit on this site).
export type Post = {
  slug: string
  title: string
  published: string
  category: 'Essay' | 'Measurement' | 'Economics' | 'Field notes'
  minutes: number
  excerpt: string
}

/** Reading time at 230 words a minute, from each post's word count. */
export const POSTS: Post[] = [
  { slug: 'a-dead-sensor-in-high-quality-folding', title: 'A joint sensor in lerobot/high_quality_folding reads zero for 25 minutes', published: '2026-12-10', category: 'Measurement', minutes: 4,
    excerpt: 'We ran a data quality check over seven popular LeRobot datasets. In 42 episodes of high_quality_folding, a wrist joint reports 0.000 while it is commanded to about 45 degrees.' },
  { slug: 'where-physical-ai-actually-works', title: 'Where physical AI actually works', published: '2026-11-23', category: 'Essay', minutes: 10,
    excerpt: 'Physical AI works where the physics is low dimensional, the domain is narrow, and success is measured over millions of real trials. It fails everywhere else.' },
  { slug: 'a-robot-beats-a-worker-at-68-hours-a-week', title: 'A robot beats a worker at 68 hours a week', published: '2026-11-23', category: 'Economics', minutes: 15,
    excerpt: "A robot's cost per hour is its annual charge divided by the hours it runs. That ratio, not capability, decides which industries convert." },
  { slug: 'the-measurement-problem', title: 'The measurement problem', published: '2026-11-23', category: 'Measurement', minutes: 6,
    excerpt: 'A robot arm was off by 17.5 degrees at the wrist for two weeks and every tool in the toolchain reported success.' },
  { slug: 'what-lerobot-got-right', title: 'What LeRobot got right', published: '2026-11-21', category: 'Field notes', minutes: 2,
    excerpt: 'A genuine appreciation for what the HuggingFace LeRobot project changed about robot learning, and where the work continues.' },
  { slug: 'sim-to-real-is-a-data-problem', title: 'Sim to real is a data problem, not a physics problem', published: '2026-11-21', category: 'Field notes', minutes: 2,
    excerpt: 'Most sim to real failure has nothing to do with physics accuracy. It is about what data you collected and how you labeled failure.' },
  { slug: 'why-five-tools', title: 'Why five tools', published: '2026-11-21', category: 'Essay', minutes: 2,
    excerpt: 'On why the robot learning stack is so fragmented and what that costs engineers every single day.' },
]

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug)
}
