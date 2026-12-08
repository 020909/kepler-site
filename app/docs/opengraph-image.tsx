import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Kepler docs.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Kepler docs.', subtitle: 'The docs that ship with the app.' })
}
