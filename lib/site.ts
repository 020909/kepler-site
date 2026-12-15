export const SITE_URL = 'https://kyroslabs.tech'
export const GITHUB_REPO = '020909/kepler-app'
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`

export type NavChild = { href: string; label: string; detail: string; icon: 'why' | 'how' | 'careers' | 'contact' }
export type NavItem = { href: string; label: string; children?: readonly NavChild[] }

export const NAV: readonly NavItem[] = [
  { href: '/product', label: 'Product' },
  { href: '/check', label: 'Check data' },
  { href: '/docs', label: 'Docs' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/research', label: 'Research' },
  {
    href: '/company',
    label: 'Company',
    children: [
      { href: '/company#why', label: 'Why it exists', detail: 'Robot learning has a measurement problem', icon: 'why' },
      { href: '/company#how', label: 'How we build it', detail: 'Local-first, limits written down, results signed', icon: 'how' },
      { href: '/careers', label: 'Careers', detail: 'Two roles open, both founding', icon: 'careers' },
      { href: '/contact', label: 'Talk to us', detail: 'Beta, research, press or privacy', icon: 'contact' },
    ],
  },
]

export const FOOTER = [
  { title: 'Product', links: [
    { href: '/product', label: 'Overview' },
    { href: '/download', label: 'Download the beta' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/changelog', label: 'Changelog' },
    { href: GITHUB_URL, label: 'Source on GitHub' },
  ] },
  { title: 'Docs', links: [
    { href: '/docs', label: 'Kepler for robotics teams' },
    { href: '/docs/your-eval', label: 'Bring your own eval' },
    { href: '/docs/ci-gate', label: 'CI gate' },
    { href: '/docs/datasets', label: 'Data formats' },
    { href: '/docs/claims', label: 'What a signature proves' },
  ] },
  { title: 'Research', links: [
    { href: '/research', label: 'All posts' },
    { href: '/research/the-measurement-problem', label: 'The measurement problem' },
    { href: '/research/rss.xml', label: 'RSS' },
  ] },
  { title: 'Company', links: [
    { href: '/company', label: 'About' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ] },
  { title: 'Compare', links: [
    { href: '/compare/mujoco', label: 'Kepler and MuJoCo' },
    { href: '/compare/isaac-lab', label: 'Kepler and Isaac Lab' },
    { href: '/compare/lerobot', label: 'Kepler and LeRobot' },
    { href: '/compare/foxglove', label: 'Kepler and Foxglove' },
  ] },
  { title: 'Legal', links: [
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/security', label: 'Security' },
  ] },
] as const
