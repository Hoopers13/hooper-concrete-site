import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { COMMERCIAL_SERVICES } from './lib/data/florida-data'
import { commercialHubTarget } from './lib/seo/indexable-services'

function toSlug(s: string) {
  return s.toLowerCase().replace(/\s+/g, '-')
}

function findServiceForKeyword(services: any[], keywordSlug: string) {
  // Keywords are either plain strings or KeywordData objects with a .keyword field
  return services.find((s) =>
    s.keywords.some((k: any) => toSlug(typeof k === "string" ? k : k.keyword) === keywordSlug),
  )
}

function normalize(pathname: string) {
  let p = pathname.toLowerCase()
  if (p.length > 1) p = p.replace(/\/+$/, '')
  return p
}

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone()
  const pathname = normalize(url.pathname)

  if (pathname === '/residential-locations') {
    url.pathname = '/residential-concrete'
    return NextResponse.redirect(url, 308)
  }

  if (pathname === '/commercial-locations') {
    url.pathname = '/commercial-concrete'
    return NextResponse.redirect(url, 308)
  }

  // 4-segment leaf: /<base>-locations/<service>/<keyword>/<city-state>
  const leaf = pathname.match(/^\/(commercial|residential)-locations\/([^\/]+)\/([^\/]+)\/([^\/]+)$/)
  if (leaf) {
    const base = leaf[1] as 'commercial' | 'residential'
    url.pathname = base === 'residential' ? '/residential-concrete' : commercialHubTarget(leaf[2])
    return NextResponse.redirect(url, 308)
  }

  // One service segment: keep the five commercial hubs, fold everything else.
  const hub = pathname.match(/^\/(commercial|residential)-locations\/([^\/]+)$/)
  if (hub) {
    const base = hub[1] as 'commercial' | 'residential'
    url.pathname = base === 'residential' ? '/residential-concrete' : commercialHubTarget(hub[2])
    if (url.pathname === pathname) return NextResponse.next()
    return NextResponse.redirect(url, 308)
  }

  // 3-segment short URL: /<base>-locations/<keyword>/<city-state>
  const short = pathname.match(/^\/(commercial|residential)-locations\/([^\/]+)\/([^\/]+)$/)
  if (short) {
    const base = short[1] as 'commercial' | 'residential'
    if (base === 'residential') {
      url.pathname = '/residential-concrete'
      return NextResponse.redirect(url, 308)
    }
    const service = findServiceForKeyword(COMMERCIAL_SERVICES, short[2])
    url.pathname = commercialHubTarget(service?.id)
    return NextResponse.redirect(url, 308)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/residential-locations',
    '/residential-locations/:path*',
    '/commercial-locations',
    '/commercial-locations/:path*',
  ],
}
