// Removed "use client" to allow SSG

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { COMMERCIAL_SERVICES, COMMERCIAL_CITIES } from "@/lib/data/florida-data"
import { getCityEnrichment } from "@/lib/data/city-local-facts"
import { SURVIVOR_PATHS } from "@/lib/data/consolidation/survivors"
import { getKeywordString, getKeywordData } from "@/lib/data/keyword-helpers"
import { PseoNarrative } from "@/components/pseo-narrative"
import { drawFaqs, seededDraw } from "@/lib/seo/pseo-engine"
import { authorityCitations } from "@/lib/seo/pseo-links"
import CommercialForm from "./CommercialForm"
import { CityLocalInsights } from "@/components/city-local-insights"
import { KeywordChallengesSection } from "@/components/keyword-challenges-section"
import { buildPseoContext } from "@/lib/seo/build-pseo-context"
import { resolveKeywordContent } from "@/lib/seo/resolve-keyword-content"
import { asset } from "@/lib/media"

export const revalidate = 86400

// Consolidation: only survivor URLs are built; pruned permutations 308 to their hub via middleware.
export const dynamicParams = false

export async function generateStaticParams() {
  return [];
}



export async function generateMetadata({
  params: paramsPromise,
}: { params: Promise<{ service: string; keyword: string; "city-state": string }> }): Promise<Metadata> {
  const params = await paramsPromise
  const service = COMMERCIAL_SERVICES.find((s) => s.id === params.service)
  const city = COMMERCIAL_CITIES.find((c) => c.slug === params["city-state"])

  if (!service || !city) return { title: "Page Not Found" }

  // Resolve the canonical keyword from the slug so hyphenated keywords (e.g. "tilt-up") survive the round-trip
  const keywordEntry = service.keywords.find(
    (k) => getKeywordString(k).toLowerCase().replace(/\s+/g, "-") === params.keyword.toLowerCase(),
  )
  const keyword = keywordEntry ? getKeywordString(keywordEntry) : params.keyword.replace(/-/g, " ")

  const cityName = city.city
  const state = city.state

  // On-Page SEO KB: 50-60 chars, primary keyword front-loaded; root layout template appends the brand
  const title = `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} ${cityName}, ${state}`
  // On-Page SEO KB: 150-160 chars, [Hook]. [Supporting Detail]. [CTA].
  const description = `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} in ${cityName}, ${state}. Licensed & insured, 20+ years experience. ${service.averageProjectSize ? `Projects ${service.averageProjectSize}.` : ''} Free quotes: (352) 234-4191.`

  return {
    title,
    description,
      openGraph: {
      title,
      description,
      images: [
        {
          url: asset("/retail-construction.png"),
          width: 1200,
          height: 630,
          alt: `Commercial ${keyword} in ${cityName}, ${state} by Hooper & Sons`,
        },
      ],
      type: "website",
      locale: "en_US",
      url: `https://www.hooperandsonsconcrete.com/commercial-locations/${service.id}/${params.keyword}/${params["city-state"]}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [asset("/retail-construction.png")],
    },
    alternates: {
      canonical: `https://www.hooperandsonsconcrete.com/commercial-locations/${service.id}/${params.keyword}/${params["city-state"]}`,
    },
    robots: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  }
}

export default async function CommercialServiceCityPage({
  params: paramsPromise,
}: { params: Promise<{ service: string; keyword: string; "city-state": string }> }) {
  const params = await paramsPromise
  const service = COMMERCIAL_SERVICES.find((s) => s.id === params.service)
  const city = COMMERCIAL_CITIES.find((c) => c.slug === params["city-state"])

  if (!service || !city) {
    notFound()
  }

  // Resolve the canonical keyword from the slug so hyphenated keywords (e.g. "tilt-up") survive the round-trip
  const keywordEntry = service.keywords.find(
    (k) => getKeywordString(k).toLowerCase().replace(/\s+/g, "-") === params.keyword.toLowerCase(),
  )
  const keyword = keywordEntry ? getKeywordString(keywordEntry) : params.keyword.replace(/-/g, " ")
  const serviceName = service.name
  const pageUrl = `https://www.hooperandsonsconcrete.com/commercial-locations/${service.id}/${params.keyword}/${params["city-state"]}`

  // Keyword-specific content, falling back to the service's first keyword
  const keywordObject = keywordEntry ? getKeywordData(keywordEntry) : service.keywords[0] ? getKeywordData(service.keywords[0]) : null

  // Authoritative geo enrichment (location-database) fills gaps + grounds the city entity.
  const enrich = getCityEnrichment(city.slug)
  const rawCounty = city.county ?? enrich.county
  const cityCounty = rawCounty ? rawCounty.replace(/\s+County$/i, "") : undefined
  const cityLandmarks = (city.landmarks?.length ? city.landmarks : enrich.landmarks) ?? []
  const citySameAs = [enrich.wikipediaUrl, enrich.officialWebsite].filter(Boolean)
  const cityContainedInPlace = [
    ...(cityCounty ? [{ "@type": "AdministrativeArea", "name": `${cityCounty} County` }] : []),
    ...(enrich.metro ? [{ "@type": "Place", "name": `${enrich.metro} metro area` }] : []),
  ]
  const areaServedCity = {
    "@type": "City",
    "name": `${city.city}, ${city.state}`,
    ...(citySameAs.length ? { "sameAs": citySameAs } : {}),
    ...(cityContainedInPlace.length
      ? { "containedInPlace": cityContainedInPlace.length === 1 ? cityContainedInPlace[0] : cityContainedInPlace }
      : {}),
  }

  const pseoSeed = `commercial/${service.id}/${params.keyword}/${params["city-state"]}`
  const pseoCtx = buildPseoContext({
    keyword,
    serviceName,
    city,
    enrich,
    audience: "business owners",
  })
  const keywordContent = resolveKeywordContent(keywordEntry, service, pseoCtx, pseoSeed)

  // GEO/AIO: Build FAQ items for FAQPage schema + on-page display.
  // Two page-specific FAQs (cost + licensing) plus seeded pooled FAQs for uniqueness at scale.
  const faqItems = [
    {
      question: `How much does ${keyword} cost in ${city.city}, ${city.state}?`,
      answer: `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} costs in ${city.city} typically range ${service.averageProjectSize || '$5,000 - $500,000'} depending on project scope, site conditions, and specifications. Hooper & Sons provides free, no-obligation quotes with transparent pricing — call (352) 234-4191.`
    },
    {
      question: `Is Hooper & Sons licensed for ${keyword} in ${city.city}, ${city.state}?`,
      answer: `Yes. Hooper & Sons is fully licensed and insured for commercial concrete work throughout Florida, including ${city.city}${city.county ? ` in ${city.county}` : ''}. We maintain all required state and local licenses, general liability insurance, and workers' compensation coverage.`
    },
    ...drawFaqs(pseoCtx, pseoSeed, 5),
  ]

  // Seeded internal link sets (stable per URL, distributed across the silo).
  const nearbyCities = seededDraw(COMMERCIAL_CITIES.filter((c) => c.slug !== city.slug), 8, pseoSeed + ":nearby")
  const otherServices = seededDraw(COMMERCIAL_SERVICES.filter((s) => s.id !== service.id), 4, pseoSeed + ":services")
  const citations = authorityCitations(pseoSeed, 3)

  // Local geo schema — bound dynamically to the targeted city (address, coordinates, area served).
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${pageUrl}#localbusiness`,
    "name": `Hooper & Sons Concrete - ${city.city}`,
    "description": `Professional ${keyword} for commercial properties in ${city.city}, ${city.state}`,
    "image": ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
    "logo": "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
    "url": pageUrl,
    "telephone": "(352) 234-4191",
    "email": "estimating@hooperandsonsconcrete.com",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": "Saturday",
        "opens": "08:00",
        "closes": "14:00",
      },
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": city.city,
      "addressRegion": city.state,
      "postalCode": city.zipCode,
      "addressCountry": "US",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": city.lat,
      "longitude": city.lng,
    },
    "areaServed": areaServedCity,
  }

  // Service schema ties the specific service to the targeted city dynamically.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    "serviceType": keyword,
    "name": `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} in ${city.city}, ${city.state}`,
    "provider": { "@id": `${pageUrl}#localbusiness` },
    "areaServed": areaServedCity,
    "url": pageUrl,
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Local geo + service schema — dynamically targeted to this city */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.hooperandsonsconcrete.com"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Commercial Concrete",
                "item": "https://www.hooperandsonsconcrete.com/commercial-concrete"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": "Commercial Locations",
                "item": "https://www.hooperandsonsconcrete.com/commercial-locations"
              },
              {
                "@type": "ListItem",
                "position": 4,
                "name": serviceName,
                "item": `https://www.hooperandsonsconcrete.com/commercial-locations/${service.id}`
              },
              {
                "@type": "ListItem",
                "position": 5,
                "name": `${keyword} in ${city.city}`,
                "item": pageUrl
              }
            ]
          })
        }}
      />
      {/* GEO/AIO: FAQPage schema for AI citation eligibility */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqItems.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })
        }}
      />
      <Navigation />
      {/* Hero Section — On-Page SEO: primary keyword in H1, first 100 words */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 capitalize">
            {keyword} in {city.city}, {city.state}
          </h1>
          {/* GEO: Authoritative opening statement with specific data */}
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Hooper & Sons provides {keyword} in {city.city}{cityCounty ? `, ${cityCounty} County` : ''}.
            {service.averageProjectSize && ` Typical projects range ${service.averageProjectSize}.`}
            {' '}Licensed, insured, and serving businesses and property owners across a community of{' '}
            {city.population?.toLocaleString() || enrich.population?.toLocaleString() || '50,000+'}
            {cityLandmarks.length > 0 ? ` near ${cityLandmarks[0]} and surrounding corridors` : ` throughout ${city.city}`}.
          </p>
          <a href="#quote-form" className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors">
            Get Free Quote - Licensed & Insured
          </a>
        </div>
      </section>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* About Section — GEO: structured answers with E-E-A-T signals */}
            <section>
              <h2 className="text-3xl font-bold mb-6">
                {keyword.charAt(0).toUpperCase() + keyword.slice(1)} Services in {city.city}, {cityCounty ? `${cityCounty} County` : city.state}
              </h2>
              <div className="prose prose-lg max-w-none">
                {/* GEO: Definition-style opening for AI extraction */}
                <p>
                  <strong>{keyword.charAt(0).toUpperCase() + keyword.slice(1)}</strong> in {city.city}, {city.state} involves {service.description?.toLowerCase() || `professional concrete construction services for commercial properties throughout ${city.city}`}. 
                  Hooper & Sons delivers {keyword} across Florida,
                  completing hundreds of commercial projects from {city.city} to statewide developments.
                </p>
                <p>
                  {keywordObject?.painPoints?.[0] && `Many business owners in ${city.city} face challenges: ${keywordObject.painPoints[0].toLowerCase()}. `}
                  {keywordObject?.benefits?.[0] && `Hooper & Sons solves this by providing ${keywordObject.benefits[0].toLowerCase()}. `}
                  {!keywordObject && `Our team brings specialized equipment, experienced crews, and deep knowledge of Florida building codes to every ${keyword} project in ${city.city}.`}
                </p>
                <p>
                  We serve commercial properties throughout {city.city}
                  {cityLandmarks.length > 0 ? ` — including sites near ${cityLandmarks.slice(0, 3).join(", ")}` : ""}.
                  {pseoCtx.population && ` With about ${pseoCtx.population} residents and workers in the trade area, ${city.city} depends on concrete that carries real loads and passes inspection.`}
                  {enrich.metro && ` As part of the ${enrich.metro} metro, development across ${cityCounty ? `${cityCounty} County` : "the region"} keeps demand high for durable ${keyword}.`}
                  {enrich.majorIndustries?.length
                    ? ` Local industries such as ${enrich.majorIndustries.slice(0, 3).join(", ")} rely on pads, drives, and structural pours built to spec.`
                    : ""}
                </p>
              </div>
            </section>

            <CityLocalInsights ctx={pseoCtx} seed={pseoSeed} />

            
            <PseoNarrative ctx={pseoCtx} seed={pseoSeed} />

            <KeywordChallengesSection
              keyword={keyword}
              painPoints={keywordContent.painPoints}
              benefits={keywordContent.benefits}
            />

            {/* Services Section — dynamic from service keywords */}
            <section>
              <h2 className="text-3xl font-bold mb-6">{serviceName} Services in {city.city}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {service.keywords.slice(0, 6).map((kw, index) => {
                  const kwStr = getKeywordString(kw)
                  const kwData = getKeywordData(kw)
                  return (
                    <div key={index} className="bg-card p-6 rounded-lg border">
                      <h3 className="text-xl font-semibold mb-3 capitalize">{kwStr}</h3>
                      <p className="text-muted-foreground">
                        {kwData?.benefits?.[0] || `Professional ${kwStr} services for commercial properties in ${city.city}.`}
                      </p>
                      <Link
                        href={`/commercial-locations/${service.id}/${kwStr.replace(/\s+/g, "-")}/${city.slug}`}
                        className="text-primary text-sm font-medium mt-2 inline-block hover:underline"
                      >
                        Learn more →
                      </Link>
                    </div>
                  )
                })}
              </div>
              {service.typicalClients && service.typicalClients.length > 0 && (
                <p className="mt-4 text-muted-foreground">
                  We serve {service.typicalClients.join(', ')} throughout {city.city} and {city.county || city.state}.
                </p>
              )}
            </section>

            {/* Why Choose Us — E-E-A-T signals, specific data */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Why Choose Hooper & Sons for {keyword} in {city.city}?</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">1</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">20+ Years of {keyword} Experience</h3>
                    <p>Hooper & Sons can discuss commercial concrete projects relevant to {keyword} in {city.city} and {city.county || 'surrounding counties'}.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">2</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Licensed, Insured & Florida-Certified</h3>
                    <p>Fully licensed and insured with general liability and workers' comp coverage. We maintain all state and local certifications required for {keyword} in {city.state}.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">3</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Transparent Pricing & Free Quotes</h3>
                    <p>{service.averageProjectSize ? `Projects typically range ${service.averageProjectSize}. ` : ''}Every quote includes itemized costs, material specs, and a guaranteed timeline — no hidden fees or surprise charges.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">4</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Local {city.city} Expertise</h3>
                    <p>Deep knowledge of {city.city}'s building codes, soil conditions, and Florida's climate challenges — including hurricane-rated specifications and heat-resistant concrete mixes.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Process Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Our {keyword} Process</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">1. Initial Consultation</h3>
                  <p>
                    We meet with you to discuss your project requirements, timeline, and budget for your {keyword}{" "}
                    project in {city.city}.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">2. Site Assessment</h3>
                  <p>
                    Our team conducts a thorough site evaluation to determine the best approach for your specific
                    location.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">3. Design & Planning</h3>
                  <p>We create detailed plans and specifications tailored to your project's unique requirements.</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">4. Construction</h3>
                  <p>
                    Our experienced team executes the project with precision, maintaining the highest quality standards.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">5. Final Inspection</h3>
                  <p>We conduct a comprehensive inspection to ensure everything meets our exacting standards.</p>
                </div>
              </div>
            </section>

            {/* Local Information — Thin Content KB: unique local context per page */}
            <section>
              <h2 className="text-3xl font-bold mb-6">
                {keyword.charAt(0).toUpperCase() + keyword.slice(1)} Serving {city.city}, {city.state}
              </h2>
              <div className="prose prose-lg max-w-none">
                <p>
                  Hooper & Sons provides {keyword} throughout {city.city}{city.county ? ` in ${city.county}` : ''}, {city.state} (ZIP: {city.zipCode}).
                  {city.population && ` With a population of ${city.population.toLocaleString()}, ${city.city} represents a significant commercial market`}
                  {city.landmarks && city.landmarks.length > 0 ? ` with key areas including ${city.landmarks.join(', ')}.` : '.'}
                </p>
                <p>
                  Our teams are based at 16297 Cortez Blvd, Brooksville, FL 34601 — giving us efficient access to {city.city} job sites.
                  We understand local permitting requirements, Florida DOT specifications, and the soil and weather conditions unique to the {city.city} area.
                </p>
                {keywordObject?.localVariations && keywordObject.localVariations.length > 0 && (
                  <p>
                    Local clients also search for: {keywordObject.localVariations.join(', ')}. Hooper & Sons handles all of these {keyword} variations in {city.city}.
                  </p>
                )}
              </div>
            </section>

            {/* FAQ Section — GEO/AIO: on-page display matching FAQPage schema */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions: {keyword} in {city.city}</h2>
              <div className="space-y-4">
                {faqItems.map((faq, index) => (
                  <details key={index} className="bg-card border rounded-lg group" open={index === 0}>
                    <summary className="p-4 font-semibold cursor-pointer list-none flex justify-between items-center">
                      {faq.question}
                      <span className="text-muted-foreground group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <div className="px-4 pb-4 text-muted-foreground">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-card p-6 rounded-lg border" id="quote-form">
              <h3 className="text-2xl font-bold mb-4">Get Your Free Quote</h3>
              <CommercialForm serviceName={serviceName} city={city.city} state={city.state} />
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-4">Nearby Service Areas</h3>
              <ul className="space-y-2">
                {nearbyCities.map((nearbyCity) => (
                    <li key={nearbyCity.slug}>
                      <Link
                        href={`/commercial-locations/${service.id}/${params.keyword}/${nearbyCity.slug}`}
                        className="text-primary hover:underline text-sm"
                      >
                        {keyword} in {nearbyCity.city}, {nearbyCity.state}
                      </Link>
                    </li>
                  ))}
              </ul>
              <Link
                href={`/commercial-locations/${service.id}`}
                className="text-primary hover:underline text-sm font-semibold mt-4 inline-block"
              >
                All {serviceName} locations →
              </Link>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-4">Other Services in {city.city}</h3>
              <ul className="space-y-2">
                {otherServices.map((otherService) => {
                    const firstKeyword = getKeywordString(otherService.keywords[0])
                    return (
                      <li key={otherService.id}>
                        <Link
                          href={`/commercial-locations/${otherService.id}/${firstKeyword.toLowerCase().replace(/\s+/g, "-")}/${params["city-state"]}`}
                          className="text-primary hover:underline text-sm"
                        >
                          {otherService.name} in {city.city}
                        </Link>
                      </li>
                    )
                  })}
              </ul>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-4">Industry Standards & Resources</h3>
              <ul className="space-y-2">
                {citations.map((cite) => (
                  <li key={cite.href}>
                    <a
                      href={cite.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-sm"
                    >
                      {cite.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-4">Contact Info</h3>
              <div className="space-y-2">
                <p>
                  <strong>Phone:</strong> (352) 234-4191
                </p>
                <p>
                  <strong>Email:</strong> estimating@hooperandsonsconcrete.com
                </p>
                <p>
                  <strong>Hours:</strong> Mon-Fri 7AM-6PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* CTA Section — On-Page SEO: keyword in heading, strong conversion copy */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Get a Free {keyword} Quote in {city.city}</h2>
          <p className="text-xl mb-4 max-w-2xl mx-auto">
            Hooper & Sons delivers {keyword} backed by 20+ years of Florida commercial concrete experience. Licensed, insured, and ready to start your project.
          </p>
          <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
            {service.averageProjectSize ? `Projects from ${service.averageProjectSize}. ` : ''}No-obligation estimates with transparent, itemized pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:3522344191"
              className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors"
            >
              Call (352) 234-4191
            </a>
            <a
              href="#quote-form"
              className="border-2 border-accent text-accent px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              Request Online Quote
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "@id": `https://www.hooperandsonsconcrete.com/commercial-locations/${service.id}/${params.keyword}/${params["city-state"]}#localbusiness`,
            "name": `Hooper & Sons - ${keyword} in ${city.city}`,
            "description": `Professional ${keyword} services in ${city.city}, ${city.state}. ${service.description || 'Expert concrete construction for commercial projects.'}`,
            "image": ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
            "logo": "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
            "url": `https://www.hooperandsonsconcrete.com/commercial-locations/${service.id}/${params.keyword}/${params["city-state"]}`,
            "telephone": "(352) 234-4191",
            "email": "estimating@hooperandsonsconcrete.com",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "07:00",
                "closes": "17:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "08:00",
                "closes": "14:00"
              }
            ],
            "address": {
              "@type": "PostalAddress",
              "addressLocality": city.city,
              "addressRegion": city.state,
              "postalCode": city.zipCode,
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": city.lat,
              "longitude": city.lng
            },
            "areaServed": {
              "@type": "City",
              "name": city.city,
              "addressRegion": city.state,
              "addressCountry": "US"
            },
            "serviceType": keyword,
            "priceRange": "$$",
            "sameAs": [
              "https://www.facebook.com/hooperandsons",
              "https://www.linkedin.com/company/hooperandsons"
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": `${serviceName} Services`,
              "itemListElement": service.typicalClients?.map((client, index) => ({
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": `${keyword} for ${client}`,
                  "description": `Professional ${keyword} services for ${client.toLowerCase()} in ${city.city}`
                }
              })) || []
            }
          })
        }}
      />
    </div>
  )
}
