import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import '../src/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Afrobeat History - Interactive Timeline',
  description: 'Explore the origins and evolution of Afrobeat music through an interactive multimedia timeline featuring Fela Kuti and the Afrobeat movement.',
  keywords: ['Afrobeat', 'Fela Kuti', 'African music', 'timeline', 'history', 'music education'],
  authors: [{ name: 'Afrobeat History Project' }],
  viewport: 'width=device-width, initial-scale=1',
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background">
          {children}
        </div>
      </body>
    </html>
  )
}
