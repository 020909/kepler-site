import type { Arch } from '@/lib/releases'

type UAData = { getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }> }

/** Best guess at the visitor's Mac chip. Returns null when the browser does not say. */
export async function detectArch(): Promise<Arch | null> {
  if (typeof navigator === 'undefined' || !/Mac/.test(navigator.userAgent)) return null
  try {
    const ua = (navigator as Navigator & { userAgentData?: UAData }).userAgentData
    const hints = await ua?.getHighEntropyValues?.(['architecture'])
    if (hints?.architecture === 'arm') return 'arm64'
    if (hints?.architecture === 'x86') return 'x64'
  } catch {}
  try {
    // Safari and Firefox report an Intel UA on every Mac; the GPU name tells them apart.
    const gl = document.createElement('canvas').getContext('webgl')
    const ext = gl?.getExtension('WEBGL_debug_renderer_info')
    const renderer = ext && gl ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''
    if (/Apple (M\d|GPU)/i.test(renderer)) return 'arm64'
    if (/Intel|AMD|Radeon/i.test(renderer)) return 'x64'
  } catch {}
  return null
}
