import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Happy Valentine\'s Day ❤️',
  description: 'A romantic Valentine\'s Day surprise created with love',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}