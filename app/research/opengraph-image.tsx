import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Research.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Research.', subtitle: 'Measuring robot learning honestly.' })
}
