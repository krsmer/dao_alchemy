import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Martian_Mono } from 'next/font/google'
import './globals.css'

const text = Bricolage_Grotesque({ subsets: ['latin', 'latin-ext'], variable: '--font-text' })
const mono = Martian_Mono({ subsets: ['latin'], variable: '--font-mono' })

const title = 'DAO board: one wallet, one vote'
const description = 'Put a proposal on the board and let every wallet add one mark to it. A small on-chain voting app.'

export const metadata: Metadata = {
  metadataBase: new URL('https://dao-alchemy.vercel.app'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, url: '/', type: 'website' },
}

export const viewport: Viewport = { themeColor: '#1b3129' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#board">Skip to the board</a>
        {children}
        <svg width="0" height="0" aria-hidden="true" className="defs">
          <filter id="chalk" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.6" result="rough" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -6 4.3" result="holes" />
            <feComposite in="rough" in2="holes" operator="in" />
          </filter>
        </svg>
      </body>
    </html>
  )
}
