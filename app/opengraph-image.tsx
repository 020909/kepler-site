import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Kepler: test physical AI fairly. Catch the bad episodes. Prove what changed.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Test physical AI fairly.', subtitle: 'Catch the bad episodes. Prove what changed.', label: 'Kepler · Mac · Free during beta' })
}
