import { ImageResponse } from 'next/og'

export const alt = 'DAO board: one wallet, one vote, seven days'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#1b3129', color: '#eef1e6' }}>
        <svg width="348" height="288" viewBox="0 0 58 48">
          <path d="M10 5v38M21 4v39M32 6v37M43 5v38M2 36 54 11" fill="none" stroke="#eef1e6" strokeWidth="3.4" strokeLinecap="round" />
        </svg>
        <div style={{ display: 'flex', fontSize: 68, letterSpacing: -2 }}>One wallet, one vote, seven days.</div>
      </div>
    ),
    size
  )
}
