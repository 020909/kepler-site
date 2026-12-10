import { ogImage, ogSize, ogContentType } from '@/lib/og'
import { getPost } from '@/content/posts'

const post = getPost('a-dead-sensor-in-high-quality-folding')!
export const alt = post.title
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return ogImage({ title: post.title, label: `Research · ${post.category}` })
}
