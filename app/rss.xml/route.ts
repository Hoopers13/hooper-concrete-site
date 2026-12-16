import {
  COMMERCIAL_CITIES,
  COMMERCIAL_SERVICES,
  RESIDENTIAL_CITIES,
  RESIDENTIAL_SERVICES,
} from "@/lib/data/florida-data"
import { getKeywordString } from "@/lib/data/keyword-helpers"

function formatDate(d: Date) {
  return d.toUTCString()
}

export async function GET() {
  const baseUrl = "https://www.hooperandsonsconcrete.com"
  const now = new Date()

  const staticPages = [
    { path: "", title: "Home" },
    { path: "/about", title: "About Hooper & Sons" },
    { path: "/contact", title: "Contact" },
    { path: "/gallery", title: "Gallery" },
    { path: "/testimonials", title: "Why Clients Choose Us" },
    { path: "/commercial-concrete", title: "Commercial Concrete" },
    { path: "/residential-concrete", title: "Residential Concrete" },
  ]

  // Build a modest set of location pages (limit to keep feed reasonable)
  const pages: { path: string; title: string; lastmod: string }[] = []

  // take first 20 commercial service keywords x first 10 cities = up to 200 items
  Object.entries(COMMERCIAL_SERVICES).forEach(([serviceId, service]) => {
    service.keywords.slice(0, 20).forEach((keyword) => {
      const keywordStr = getKeywordString(keyword)
      COMMERCIAL_CITIES.slice(0, 10).forEach((city) => {
        const path = `/commercial-locations/${serviceId}/${keywordStr.toLowerCase().replace(/\s+/g, "-")}/${city.slug}`
        pages.push({ path, title: `${service.name} in ${city.city}`, lastmod: now.toISOString() })
      })
    })
  })

  // take first 20 residential service keywords x first 10 cities
  Object.entries(RESIDENTIAL_SERVICES).forEach(([serviceId, service]) => {
    service.keywords.slice(0, 20).forEach((keyword) => {
      const keywordStr = getKeywordString(keyword)
      RESIDENTIAL_CITIES.slice(0, 10).forEach((city) => {
        const path = `/residential-locations/${serviceId}/${keywordStr.toLowerCase().replace(/\s+/g, "-")}/${city.slug}`
        pages.push({ path, title: `${service.name} in ${city.city}`, lastmod: now.toISOString() })
      })
    })
  })

  // Combine static and generated pages, but keep size reasonable by limiting items
  const items = [
    ...staticPages.map((p) => ({ path: p.path, title: p.title, lastmod: now.toISOString() })),
    ...pages,
  ].slice(0, 300)

  const rssItems = items
    .map(
      (it) => `  <item>
    <title><![CDATA[${it.title}]]></title>
    <link>${baseUrl}${it.path}</link>
    <guid isPermaLink="true">${baseUrl}${it.path}</guid>
    <pubDate>${formatDate(new Date(it.lastmod))}</pubDate>
    <description><![CDATA[Latest updates and service pages from Hooper & Sons - ${it.title}]]></description>
  </item>`,
    )
    .join("\n")

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Hooper & Sons Concrete - Updates</title>
  <link>${baseUrl}</link>
  <description>Recent service and location pages from Hooper & Sons Concrete</description>
  <language>en-us</language>
  <lastBuildDate>${formatDate(now)}</lastBuildDate>
${rssItems}
</channel>
</rss>`

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
