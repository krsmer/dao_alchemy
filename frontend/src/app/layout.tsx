import { Web3Provider } from '@/context/Web3Context'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DAO Application',
  description: 'Decentralized Autonomous Organization - Create and vote on proposals',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  )
}
