import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Kepler: test robot models fairly. Catch the bad episodes. Prove what changed.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Test robot models fairly.', subtitle: 'Catch the bad episodes. Prove what changed.', label: 'Kepler · Mac · Free during beta' })
}
