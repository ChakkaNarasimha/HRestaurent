import type { Metadata } from 'next'
import { Playfair_Display, Poppins } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800', '900'],
})

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800'],
})

export const metadata: Metadata = {
  title: 'Sri Lakshmi Sai Haritha Restaurant | Best Authentic Indian & Tandoori Food',
  description:
    'Experience authentic Indian cuisine at Sri Lakshmi Sai Haritha Restaurant. Specializing in tandoori dishes, veg meals, biryani, and traditional tiffins.',
  keywords:
    'Indian restaurant, tandoori, biryani, veg meals, tiffins, authentic cuisine, family restaurant',
  openGraph: {
    title: 'Sri Lakshmi Sai Haritha Restaurant',
    description: 'Experience authentic Indian cuisine and traditional flavors',
    type: 'website',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="theme-color" content="#c85a5a" />
      </head>
      <body className={`${playfair.variable} ${poppins.variable} font-sans`}>
        {children}
      </body>
    </html>
  )
}
