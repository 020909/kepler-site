export const SITE_URL = 'https://kyroslabs.tech'

export const NAV = [
  { href: '/product', label: 'Product' },
  { href: '/docs', label: 'Docs' },
  { href: '/changelog', label: 'Changelog' },
  { href: '/research', label: 'Research' },
  { href: '/company', label: 'Company' },
] as const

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
  { title: 'Legal', links: [
    { href: '/privacy', label: 'Privacy' },
    { href: '/terms', label: 'Terms' },
    { href: '/security', label: 'Security' },
  ] },
] as const
