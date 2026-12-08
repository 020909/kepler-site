import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Free during beta.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Free during beta.', subtitle: 'Local-first. Your data stays on your Mac.' })
}
