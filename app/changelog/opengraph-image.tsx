import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Changelog.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Changelog.', subtitle: 'What changed in each release, and the commit it came from.' })
}
