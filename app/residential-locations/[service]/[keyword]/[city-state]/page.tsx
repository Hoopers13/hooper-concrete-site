// Removed "use client" to allow SSG

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RESIDENTIAL_CITIES, RESIDENTIAL_SERVICES } from "@/lib/data/florida-data"
import { getCityEnrichment } from "@/lib/data/city-local-facts"
import { SURVIVOR_PATHS } from "@/lib/data/consolidation/survivors"
import { getKeywordString, getKeywordData } from "@/lib/data/keyword-helpers"
import { PseoNarrative } from "@/components/pseo-narrative"
import { drawFaqs, seededDraw } from "@/lib/seo/pseo-engine"
import { authorityCitations } from "@/lib/seo/pseo-links"
import ResidentialForm from "./ResidentialForm"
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
  const service = RESIDENTIAL_SERVICES.find((s) => s.id === params.service)
  const city = RESIDENTIAL_CITIES.find((c) => c.slug === params["city-state"])

  if (!service || !city) return { title: "Page Not Found" }

  // Resolve the canonical keyword from the slug so hyphenated keywords survive the round-trip
  const keywordEntry = service.keywords.find(
    (k) => getKeywordString(k).toLowerCase().replace(/\s+/g, "-") === params.keyword.toLowerCase(),
  )
  const keyword = keywordEntry ? getKeywordString(keywordEntry) : params.keyword.replace(/-/g, " ")

  const cityName = city.city
  const state = city.state
  const serviceName = service.name

  // KB compliant: 50-60 chars total (template adds ~35 chars)
  // Format: "City keyword" (max 25 chars) + template
  const title = `${cityName} ${keyword}`
  // KB compliant: 150-160 chars max
  const description = `${cityName}, ${state} homeowners: ${keyword} by Hooper & Sons. Licensed & insured. Free estimates: (352) 234-4191.`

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
          alt: `Residential ${keyword} in ${cityName}, ${state} by Hooper & Sons`,
        },
      ],
      type: "website",
      locale: "en_US",
      url: `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}/${params.keyword}/${params["city-state"]}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [asset("/retail-construction.png")],
    },
    alternates: {
      canonical: `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}/${params.keyword}/${params["city-state"]}`,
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

export default async function ResidentialServiceCityPage({
  params: paramsPromise,
}: { params: Promise<{ service: string; keyword: string; "city-state": string }> }) {
  const params = await paramsPromise
  const service = RESIDENTIAL_SERVICES.find((s) => s.id === params.service)
  const city = RESIDENTIAL_CITIES.find((c) => c.slug === params["city-state"])

  if (!service || !city) {
    notFound()
  }

  // Resolve the canonical keyword from the slug so hyphenated keywords survive the round-trip
  const keywordEntry = service.keywords.find(
    (k) => getKeywordString(k).toLowerCase().replace(/\s+/g, "-") === params.keyword.toLowerCase(),
  )
  const keyword = keywordEntry ? getKeywordString(keywordEntry) : params.keyword.replace(/-/g, " ")
  const serviceName = service.name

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

  const pseoSeed = `residential/${service.id}/${params.keyword}/${params["city-state"]}`
  const pseoCtx = buildPseoContext({
    keyword,
    serviceName,
    city,
    enrich,
    audience: "homeowners",
  })
  const keywordContent = resolveKeywordContent(keywordEntry, service, pseoCtx, pseoSeed)

  // Seeded internal link sets (stable per URL, distributed across the silo) + pooled FAQs.
  const nearbyCities = seededDraw(RESIDENTIAL_CITIES.filter((c) => c.slug !== city.slug), 8, pseoSeed + ":nearby")
  const otherServices = seededDraw(RESIDENTIAL_SERVICES.filter((s) => s.id !== service.id), 4, pseoSeed + ":services")
  const citations = authorityCitations(pseoSeed, 3)
  const faqItems = drawFaqs(pseoCtx, pseoSeed, 6)

  // Structured Data with geo coordinates and reviews
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}/${params.keyword}/${params["city-state"]}#localbusiness`,
    "name": `Hooper & Sons Concrete - ${city.city}`,
    "description": `Professional ${keyword} services for homeowners in ${city.city}, ${city.state}`,
    "image": ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
    "logo": "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
    "url": `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}/${params.keyword}/${params["city-state"]}`,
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
    "areaServed": areaServedCity,
    "priceRange": "$$"
  };

  const breadcrumbSchema = {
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
        "name": "Residential Locations",
        "item": "https://www.hooperandsonsconcrete.com/residential-locations"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": serviceName,
        "item": `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": `${keyword} in ${city.city}`,
        "item": `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}/${params.keyword}/${params["city-state"]}`
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
    }))
  };

  const pageUrl = `https://www.hooperandsonsconcrete.com/residential-locations/${service.id}/${params.keyword}/${params["city-state"]}`
  // Service schema ties the specific service to the targeted city dynamically.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    "serviceType": keyword,
    "name": `${keyword.charAt(0).toUpperCase() + keyword.slice(1)} in ${city.city}, ${city.state}`,
    "provider": { "@id": `${structuredData["@id"]}` },
    "areaServed": areaServedCity,
    "url": pageUrl,
  };

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navigation />
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6 capitalize">
            {keyword} in {city.city}, {city.state}
          </h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Professional residential {keyword} services in {city.city}, {cityCounty ? `${cityCounty} County` : city.state} (Population: {city.population?.toLocaleString() || '25,000+'}). 
            Hooper & Sons delivers {service.description || 'exceptional concrete construction for homeowners'} with {service.averageProjectSize || 'affordable pricing'}.
            {cityLandmarks.length > 0 && ` Proudly serving neighborhoods near ${cityLandmarks[0]}.`}
          </p>
          <a href="#quote-form" className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors">
            Get Free Home Estimate - Licensed & Insured
          </a>
        </div>
      </section>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {/* About Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6">
                Professional {keyword} Services in {city.city}
              </h2>
              <div className="prose prose-lg max-w-none">
                <p>
                  <strong>{keyword.charAt(0).toUpperCase() + keyword.slice(1)}</strong> in {city.city}, {city.state}{" "}
                  means matching your pour to local soil, drainage, and Florida Building Code requirements — not a
                  one-size slab spec. Hooper & Sons works with homeowners on driveways, patios,
                  foundations, and flatwork engineered for {city.state}&apos;s heat and storm cycles.
                </p>
                <p>
                  {keywordObject?.painPoints?.[0]
                    ? `Many homeowners tell us: ${keywordObject.painPoints[0].charAt(0).toLowerCase()}${keywordObject.painPoints[0].slice(1)} `
                    : ""}
                  {keywordObject?.benefits?.[0]
                    ? `We address that with ${keywordObject.benefits[0].charAt(0).toLowerCase()}${keywordObject.benefits[0].slice(1)}. `
                    : ""}
                  {enrich.metro &&
                    `Across the ${enrich.metro} metro${cityCounty ? ` and ${cityCounty} County` : ""}, we plan access, cure times, and finishes around how your property is actually used.`}
                  {cityLandmarks.length > 0 &&
                    ` From neighborhoods near ${cityLandmarks.slice(0, 2).join(" and ")} to newer subdivisions, every lot gets its own site walk before we quote.`}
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

            {/* Services Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Our {serviceName} Services</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-lg border">
                  <h3 className="text-xl font-semibold mb-3">Driveways</h3>
                  <p>Beautiful and durable concrete driveways that enhance your home's curb appeal in {city.city}.</p>
                </div>
                <div className="bg-card p-6 rounded-lg border">
                  <h3 className="text-xl font-semibold mb-3">Patios & Walkways</h3>
                  <p>Custom concrete patios and walkways designed for your outdoor living space.</p>
                </div>
                <div className="bg-card p-6 rounded-lg border">
                  <h3 className="text-xl font-semibold mb-3">Pool Decks</h3>
                  <p>Safe and stylish concrete pool decks with slip-resistant finishes.</p>
                </div>
                <div className="bg-card p-6 rounded-lg border">
                  <h3 className="text-xl font-semibold mb-3">Foundations</h3>
                  <p>Solid concrete foundations for homes, additions, and outdoor structures.</p>
                </div>
              </div>
            </section>

            {/* Why Choose Us */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Why Choose Hooper and Sons in {city.city}?</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Local Expertise</h3>
                    <p>
                      Deep understanding of {city.city}'s building codes, soil conditions, and climate requirements.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Quality Materials</h3>
                    <p>We use only the highest grade concrete and materials for long-lasting results.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Experienced Team</h3>
                    <p>Our skilled craftsmen have decades of experience in residential concrete construction.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Process Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Our {keyword} Process</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">1. Free Consultation</h3>
                  <p>
                    We meet with you to discuss your project requirements, timeline, and budget for your {keyword}{" "}
                    project in {city.city}.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">2. Site Assessment</h3>
                  <p>Our team conducts a thorough site evaluation to determine the best approach for your property.</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">3. Design & Planning</h3>
                  <p>We create detailed plans and specifications tailored to your home's unique requirements.</p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">4. Construction</h3>
                  <p>
                    Our experienced team executes the project with precision, maintaining the highest quality standards.
                  </p>
                </div>
                <div className="border-l-4 border-primary pl-6">
                  <h3 className="text-xl font-semibold mb-2">5. Final Walkthrough</h3>
                  <p>We conduct a comprehensive walkthrough to ensure everything meets our exacting standards.</p>
                </div>
              </div>
            </section>

            {/* Local Information */}
            <section>
              <h2 className="text-3xl font-bold mb-6">
                Serving {city.city}, {city.state} Homeowners
              </h2>
              <p className="text-lg mb-4">
                {city.city} is a wonderful place to call home, and we're proud to serve local homeowners with our{" "}
                {keyword} services. Whether you're building a new home or improving your existing property, our team
                understands the unique characteristics and requirements of {city.city} residential construction.
              </p>
              <p className="text-lg">
                Our local presence means faster response times, better understanding of local regulations, and a
                commitment to contributing to the beauty and value of {city.city} neighborhoods.
              </p>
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
              <ResidentialForm serviceName={serviceName} city={city.city} state={city.state} />
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-xl font-bold mb-4">Nearby Service Areas</h3>
              <ul className="space-y-2">
                {nearbyCities.map((nearbyCity) => (
                    <li key={nearbyCity.slug}>
                      <Link
                        href={`/residential-locations/${service.id}/${params.keyword}/${nearbyCity.slug}`}
                        className="text-primary hover:underline text-sm"
                      >
                        {keyword} in {nearbyCity.city}, {nearbyCity.state}
                      </Link>
                    </li>
                  ))}
              </ul>
              <Link
                href={`/residential-locations/${service.id}`}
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
                          href={`/residential-locations/${otherService.id}/${firstKeyword.toLowerCase().replace(/\s+/g, "-")}/${params["city-state"]}`}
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

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your {keyword} Project?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact Hooper and Sons today for professional {keyword} services in {city.city}, {city.state}. We're ready
            to bring your vision to life with quality craftsmanship and exceptional service.
          </p>
          <a
            href="tel:(352) 234-4191"
            className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Call (352) 234-4191
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
