import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Download Kepler.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Download Kepler.', subtitle: 'macOS and Linux x64. Every file with its SHA-256.' })
}
