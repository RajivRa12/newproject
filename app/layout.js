import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://zenflow.ai'),
  title: 'ZenFlow — Wellness marketplace & AI tools for studios',
  description: 'Discover verified wellness studios, spas, therapists and coaches — plus AI tools (Aria, Wave, Echo) that run bookings, social content, and smart retention loops.',
  keywords: 'booking app, link in bio with booking, autopilot booking, calendly alternative, fresha alternative, linktree alternative, booking software no commission, appointment app, ai content generator, no show reduction',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    url: 'https://zenflow.ai/',
    title: 'ZenFlow — Wellness marketplace & AI tools for studios',
    description: 'Discover verified wellness studios, spas, therapists and coaches — plus AI tools (Aria, Wave, Echo) that run bookings, social content, and smart retention loops.',
    images: [
      {
        url: '/assets/liam.png',
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    url: 'https://zenflow.ai/',
    title: 'ZenFlow — Wellness marketplace & AI tools for studios',
    description: 'Discover verified wellness studios, spas, therapists and coaches — plus AI tools (Aria, Wave, Echo) that run bookings, social content, and smart retention loops.',
    images: ['/assets/liam.png']
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${plusJakartaSans.variable}`}>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎒</text></svg>" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
