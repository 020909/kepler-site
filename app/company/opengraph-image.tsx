import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Kyros Labs.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Kyros Labs.', subtitle: 'The instrument for robot learning.' })
}
