import { readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'


/** The shared social card: instrument black, Geist, the Kyros mark, an optional robot poster. */
export async function ogImage({ title, subtitle, label }: { title: string; subtitle?: string; label?: string }) {
  const [sans, mono, mark] = await Promise.all([
    readFile(join(process.cwd(), 'assets', 'fonts', 'Geist-Medium.ttf')),
    readFile(join(process.cwd(), 'assets', 'fonts', 'GeistMono-Medium.ttf')),
    readFile(join(process.cwd(), 'assets', 'kyros-mark-ink.png')),
  ])
  const posterPath = join(process.cwd(), 'assets', 'og-robot.png')
  const poster = existsSync(posterPath) ? (await readFile(posterPath)).toString('base64') : null

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#000000', color: '#F5F5F7', position: 'relative', fontFamily: 'Geist' }}>
        {poster && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`data:image/png;base64,${poster}`} width={630} height={630} alt="" style={{ position: 'absolute', right: 0, top: 0, opacity: 0.9 }} />
        )}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '72px 80px', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`data:image/png;base64,${mark.toString('base64')}`} width={40} height={40} alt="" />
            <span style={{ fontSize: 30, letterSpacing: '-0.01em' }}>Kyros Labs</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 720 }}>
            <div style={{ fontSize: 60, lineHeight: 1.06, letterSpacing: '-0.035em' }}>{title}</div>
            {subtitle && <div style={{ marginTop: 22, fontSize: 28, lineHeight: 1.3, color: '#87888F', letterSpacing: '-0.01em' }}>{subtitle}</div>}
          </div>
          <div style={{ fontFamily: 'Geist Mono', fontSize: 18, letterSpacing: '0.08em', color: '#87888F', textTransform: 'uppercase' }}>
            {label ?? 'kyroslabs.tech'}
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: 'Geist', data: sans, weight: 500, style: 'normal' },
        { name: 'Geist Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  )
}
