export const SITE_URL = 'https://kyroslabs.tech'

export type NavItem = { href: string; label: string; children?: readonly { href: string; label: string }[] }

export const NAV: readonly NavItem[] = [
  { href: '/product', label: 'Product' },
  { href: '/docs', label: 'Docs' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/research', label: 'Research' },
  {
    href: '/company',
    label: 'Company',
    children: [
      { href: '/company#why', label: 'Why it exists' },
      { href: '/company#how', label: 'How we build it' },
      { href: '/careers', label: 'Careers' },
      { href: '/contact', label: 'Talk to us' },
    ],
  },
]

export const FOOTER = [
  { title: 'Product', links: [
    { href: '/product', label: 'Overview' },
    { href: '/download', label: 'Download' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/changelog', label: 'Changelog' },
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
