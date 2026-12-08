import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Work on Kepler.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Work on Kepler.', subtitle: 'Founding engineer. Robotics and ML engineer.' })
}
