import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Astronomia Luxe — Haute Horlogerie Skeleton Wristwatch',
  description:
    'Astronomia Luxe. A skeletonized perpetual calendar in 18k rose gold with hand-stitched alligator strap. 407 components. One watchmaker. Assembled to order.',
  keywords: ['haute horlogerie', 'skeleton watch', 'rose gold', 'perpetual calendar', 'luxury watch'],
  openGraph: {
    title: 'Astronomia Luxe',
    description: 'Time, laid bare.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased" style={{ backgroundColor: '#060606' }}>
        {children}
      </body>
    </html>
  )
}
