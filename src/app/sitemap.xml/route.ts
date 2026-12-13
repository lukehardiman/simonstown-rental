import {
  getAreaGuide,
  getExtraPages,
  getHomepage,
  getPageBySlug,
  getProperties,
  hasRichText,
} from '@/lib/payload'
import { DEFAULT_PAGES } from '@/lib/default-pages'

// Rendered per request so a newly published (or unpublished) property shows
// up straight away. As a static route it was frozen at build time, and
// on-demand revalidation does not reach route handlers.
export const dynamic = 'force-dynamic'

const BASE_URL = 'https://simonstownrental.com'

interface SitemapEntry {
  url: string
  /** Left out when the real date is unknown — a made-up date teaches search engines to ignore the field. */
  lastModified?: string | null
  changeFrequency: string
  priority: number
}

function urlElement(entry: SitemapEntry): string {
  const lastmod = entry.lastModified
    ? `\n    <lastmod>${new Date(entry.lastModified).toISOString().split('T')[0]}</lastmod>`
    : ''
  return `  <url>
    <loc>${entry.url}</loc>${lastmod}
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
}

export async function GET() {
  const fixedSlugs = Object.keys(DEFAULT_PAGES)
  const [properties, areaEntries, extraPages, homepage, ...fixedPages] = await Promise.all([
    getProperties(),
    getAreaGuide(),
    getExtraPages(),
    getHomepage(),
    ...fixedSlugs.map((slug) => getPageBySlug(slug)),
  ])
  const fixedUpdatedAt = (slug: string) => fixedPages[fixedSlugs.indexOf(slug)]?.updatedAt

  const staticPages: SitemapEntry[] = [
    { url: BASE_URL, lastModified: homepage.updatedAt, changeFrequency: 'monthly', priority: 1.0 },
    {
      url: `${BASE_URL}/contact`,
      lastModified: fixedUpdatedAt('contact'),
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/area-guide`,
      lastModified: fixedUpdatedAt('area-guide'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/family`,
      lastModified: fixedUpdatedAt('family'),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/history`,
      lastModified: fixedUpdatedAt('history'),
      changeFrequency: 'yearly',
      priority: 0.6,
    },
  ]

  // The property list only exists as a page once there are two or more houses
  if (properties.length > 1) {
    staticPages.push({ url: `${BASE_URL}/property`, changeFrequency: 'monthly', priority: 0.9 })
  }

  const propertyPages: SitemapEntry[] = properties.map((property) => ({
    url: `${BASE_URL}/property/${property.slug}`,
    lastModified: property.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  // Area guide entries have their own page only once they have an article
  const areaGuidePages: SitemapEntry[] = areaEntries
    .filter((entry) => hasRichText(entry.content))
    .map((entry) => ({
      url: `${BASE_URL}/area-guide/${entry.slug}`,
      lastModified: entry.updatedAt,
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  // Extra pages created under Content → Pages
  const extraPageEntries: SitemapEntry[] = extraPages.map((page) => ({
    url: `${BASE_URL}/${page.slug}`,
    lastModified: page.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  const entries = [...staticPages, ...propertyPages, ...extraPageEntries, ...areaGuidePages]

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(urlElement).join('\n')}
</urlset>`

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  })
}
