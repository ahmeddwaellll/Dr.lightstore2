import type { Metadata } from 'next'
import '@fontsource-variable/space-grotesk'
import './globals.css'
import { Providers } from './providers'

const title = 'Clash Royale Store: accounts and trophy boosting'
const description = 'Buy Clash Royale accounts, price a trophy or league boost and build your deck.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
  twitter: { card: 'summary', title, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
