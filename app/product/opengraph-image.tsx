import { ogImage, ogSize, ogContentType } from '@/lib/og'

export const alt = 'The workbench for physical AI.'
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: 'The workbench for physical AI.', subtitle: 'Data, Evaluate, Train, Replay, Code, Agents.' })
}
