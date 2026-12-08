import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Contact.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Contact.', subtitle: 'A person reads every message.' })
}
