import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Monarca Home Services - Professional Home Services in USA',
  description: 'Professional home cleaning, handyman services, maid assistance, and carpet cleaning in the USA.',
  keywords: 'home cleaning, handyman, maid service, carpet cleaning, home services, USA, New York',
  openGraph: {
    title: 'Monarca Home Services - Your Home, Our Royal Commitment',
    description: 'Professional home cleaning, handyman services, maid assistance, and carpet cleaning in the USA.',
    url: 'https://www.monarcacgi.com',
    siteName: 'Monarca Home Services',
    locale: 'en_US',
    type: 'website',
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
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="geo.region" content="US" />
        <meta name="geo.placename" content="New York" />
        <meta name="language" content="English" />
      </head>
      <body className={`${inter.className} min-h-screen bg-white`}>
        {children}
      </body>
    </html>
  )
}