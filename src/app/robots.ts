import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  // Keep staging and preview deployments out of search engines. VERCEL_ENV is
  // only set on Vercel; "production" is the live site.
  const vercelEnv = process.env.VERCEL_ENV
  if (vercelEnv && vercelEnv !== 'production') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin', '/api'],
    },
    sitemap: 'https://simonstownrental.com/sitemap.xml',
  }
}
