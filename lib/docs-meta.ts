/** Published docs, in nav order. Files are copied verbatim from kepler-app/docs by scripts/sync-app.mjs. */
export const DOCS = [
  { slug: '', file: 'kepler-for-robotics-teams.md', title: 'Kepler for robotics teams', group: 'Start' },
  { slug: 'datasets', file: 'datasets.md', title: 'Data formats and checks', group: 'Start' },
  { slug: 'your-eval', file: 'your-eval.md', title: 'Bring your own eval', group: 'Evaluate' },
  { slug: 'ci-gate', file: 'ci-gate.md', title: 'CI gate', group: 'Evaluate' },
  { slug: 'claims', file: 'claims.md', title: 'What a signature proves', group: 'Evaluate' },
  { slug: 'adapters', file: 'adapters.md', title: 'Writing an adapter', group: 'Extend' },
  { slug: 'deployment-limits', file: 'deployment-limits.md', title: 'Deployment limits', group: 'Extend' },
] as const

export type DocMeta = (typeof DOCS)[number]
export const docHref = (d: Pick<DocMeta, 'slug'>) => (d.slug ? `/docs/${d.slug}` : '/docs')
