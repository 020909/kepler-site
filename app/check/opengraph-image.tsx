import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'Is your robot data broken? Check any LeRobot dataset with Kepler'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'Is your robot data broken?', subtitle: 'Paste any LeRobot dataset. Kepler checks every episode for dead sensors and bad takes, free, in your browser.', label: 'kyroslabs.tech/check' })
}
