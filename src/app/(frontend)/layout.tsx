import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Libre_Franklin } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import React from 'react'

import { getSiteSettings } from '@/lib/payload'

import '@/styles/globals.css'

const fontDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '600', '700'],
})

const fontBody = Libre_Franklin({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
})

export const viewport: Viewport = {
  themeColor: '#2e91a5',
  width: 'device-width',
  initialScale: 1,
}

/**
 * Site-wide <head> defaults, from Site Settings → General and Search & Sharing.
 * Individual pages override the title, description and share image.
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const siteName = settings.siteName || "Simon's Town Rental"
  const ogImage = settings.seo?.ogImage
  const ogImageUrl = typeof ogImage === 'object' && ogImage !== null ? ogImage.url : null

  return {
    metadataBase: new URL('https://simonstownrental.com'),
    title: {
      default: settings.seo?.defaultTitle || siteName,
      template: `%s — ${siteName}`,
    },
    description: settings.seo?.defaultDescription || undefined,
    openGraph: {
      type: 'website',
      locale: 'en_ZA',
      siteName,
      ...(ogImageUrl && { images: [{ url: ogImageUrl }] }),
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body>
        {children}
      </body>
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
      )}
    </html>
  )
}
