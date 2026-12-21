import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { COMMERCIAL_SERVICES, COMMERCIAL_CITIES } from "@/lib/data/florida-data"
import { getKeywordString } from "@/lib/data/keyword-helpers"
import { asset } from "@/lib/media"

export const metadata = {
  title: "Commercial Service Areas in Florida",
  description:
    "Commercial concrete construction throughout Florida. Tilt-up, foundations, industrial concrete. Free quotes: (352) 234-4191.",
  alternates: {
    canonical: "https://www.hooperandsonsconcrete.com/commercial-locations",
  },
  openGraph: {
    title: "Commercial Concrete Service Areas | Hooper & Sons",
    description: "Commercial concrete construction throughout Florida. Tilt-up, foundations, industrial. Free quotes.",
    url: "https://www.hooperandsonsconcrete.com/commercial-locations",
    images: [
      {
        url: asset("/retail-construction.png"),
        width: 1200,
        height: 630,
        alt: "Commercial Concrete Services by Hooper & Sons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Commercial Concrete Service Areas | Hooper & Sons",
    description: "Commercial concrete construction throughout Florida. Free quotes.",
    images: [asset("/retail-construction.png")],
  },
}

export default async function CommercialLocationsPage() {
  const services = COMMERCIAL_SERVICES
  const areas = COMMERCIAL_CITIES

  // Limit displayed cities for page size optimization (KB compliance)
  const topCities = areas.slice(0, 15)
  const remainingCount = areas.length - 15

  // Create grouped services for display
  const groupedServices = services.reduce(
    (acc, service) => {
      acc[service.id] = service.keywords.map(k => getKeywordString(k))
      return acc
    },
    {} as Record<string, string[]>,
  )

  const serviceIds = services.map((s) => s.id)

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://www.hooperandsonsconcrete.com/commercial-locations#collectionpage",
    name: "Commercial Concrete Services - All Florida Locations",
    description: `Professional commercial concrete construction services in ${areas.length} Florida cities`,
    url: "https://www.hooperandsonsconcrete.com/commercial-locations",
    mainEntity: {
      "@type": "LocalBusiness",
      "@id": "https://www.hooperandsonsconcrete.com/#organization",
      name: "Hooper & Sons",
      image: ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
      logo: "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
      telephone: "(352) 234-4191",
      email: "estimating@hooperandsonsconcrete.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16297 Cortez Blvd",
        addressLocality: "Brooksville",
        addressRegion: "FL",
        postalCode: "34601",
        addressCountry: "US",
      },
      areaServed: areas.map(city => ({
        "@type": "City",
        name: city.city,
        addressRegion: city.state,
      }))
    }
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.hooperandsonsconcrete.com"
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Commercial Locations",
        item: "https://www.hooperandsonsconcrete.com/commercial-locations"
      }
    ]
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Navigation />

      <main>
        {/* Hero Section (video background + gradient overlay) */}
        <section className="relative overflow-hidden py-20">
          {/* Background video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={asset("/videos/hero header video of massive concrete slab job.mp4")}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />

          {/* Brand gradient overlay - defined in globals.css as .hero-gradient */}
          <div className="absolute inset-0 hero-gradient opacity-70" aria-hidden="true" />

          {/* Content sits above video + overlay */}
          <div className="relative z-50 container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Commercial Concrete <span className="text-white">Locations</span> in Florida
              </h1>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Hooper & Sons provides professional commercial concrete construction services across {areas.length}{" "}
                Florida cities. Find services in your city for tilt-up construction, foundations, industrial flooring,
                and more.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm">
                <div className="flex items-center gap-2 bg-card/90 border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-2 bg-card/90 border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>20+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2 bg-card/90 border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span>LIC SCC131153462</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  <Link href="/contact">Get Commercial Quote</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent">
                  <Link href="/commercial-concrete">Our Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Browse by Service — hub links guarantee every location leaf is reachable */}
        <section className="py-16 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-3">Browse by Commercial Service</h2>
              <p className="text-muted-foreground">
                Every service links to all {areas.length} Florida service areas.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/commercial-locations/${service.id}`}
                    className="block bg-card border border-border rounded-lg p-4 text-primary font-medium hover:shadow-md transition-shadow"
                  >
                    {service.name} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Service Areas Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Commercial Service Areas</h2>
              <p className="text-xl text-muted-foreground">
                We serve {areas.length} cities across Florida with comprehensive commercial concrete services
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {topCities.map((area) => (
                <div
                  key={area.slug}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {area.city}, {area.state}
                  </h3>
                  <div className="text-xs text-muted-foreground mb-4 space-y-1">
                    <div>
                      📍 {area.lat.toFixed(4)}, {area.lng.toFixed(4)}
                    </div>
                    <div>📮 {area.zipCode}</div>
                  </div>
                  <div className="space-y-3">
                    {services.map((service) => (
                      <div key={service.id}>
                        <div className="text-sm font-semibold text-foreground mb-1">{service.name}</div>
                        <div className="space-y-1">
                          {service.keywords.map((keyword, kidx) => {
                            const keywordStr = getKeywordString(keyword)
                            return (
                              <Link
                                key={`${service.id}-${kidx}-${area.slug}`}
                                href={`/commercial-locations/${service.id}/${keywordStr.toLowerCase().replace(/\s+/g, "-")}/${area.slug}`}
                                className="block text-sm text-primary hover:underline"
                              >
                                {keywordStr} in {area.city}
                              </Link>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Additional cities notice */}
            {remainingCount > 0 && (
              <div className="text-center mt-8">
                <p className="text-muted-foreground">
                  Plus {remainingCount} more Florida cities. <Link href="/contact" className="text-primary underline">Contact us</Link> for service in your area.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Commercial Concrete Services</h2>
              <p className="text-xl text-muted-foreground">
                Comprehensive concrete construction solutions for commercial and industrial projects
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-primary mb-3">{service.name}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">
                    Professional {service.name.toLowerCase()} services across Florida with {service.keywords.length}{" "}
                    specialized approaches.
                  </p>
                  <div className="space-y-1">
                    {service.keywords.slice(0, 3).map((keyword, index) => {
                      const keywordStr = getKeywordString(keyword)
                      return (
                        <div key={index} className="text-xs text-muted-foreground">
                          • {keywordStr}
                        </div>
                      )
                    })}
                    {service.keywords.length > 3 && (
                      <div className="text-xs text-muted-foreground">
                        + {service.keywords.length - 3} more specialties
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Commercial Project?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contact Hooper & Sons today for professional commercial concrete construction services in your Florida
              city. We provide detailed estimates and expert consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
                <Link href="/contact">Get Your Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Link href="tel:(352) 234-4191">Call (352) 234-4191</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
