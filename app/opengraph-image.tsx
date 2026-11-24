import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Kepler, the IDE for physical AI'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const font = readFileSync(join(process.cwd(), 'app/_fonts/Archivo-Regular.ttf'))
const fontData = font.buffer.slice(font.byteOffset, font.byteOffset + font.byteLength) as ArrayBuffer
const logo = readFileSync(join(process.cwd(), 'public/kyros-logo.png'))
const logoData = `data:image/png;base64,${logo.toString('base64')}`

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0c0b09',
          color: '#e6e4dd',
          padding: '76px 88px',
        }}
      >
        <img src={logoData} width={44} height={44} alt="" />

        <div style={{ display: 'flex', flex: 1, alignItems: 'center', paddingBottom: 20 }}>
          <div
            style={{
              fontFamily: 'Archivo',
              fontWeight: 400,
              fontSize: 68,
              letterSpacing: -2,
              lineHeight: 1.1,
              whiteSpace: 'pre-wrap',
            }}
          >
            {'The IDE for physical\nAI.'}
          </div>
        </div>

        <div style={{ fontFamily: 'Archivo', fontSize: 14, color: '#6b6762' }}>kyroslabs.tech</div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Archivo', data: fontData, style: 'normal', weight: 400 }],
    },
  )
}
