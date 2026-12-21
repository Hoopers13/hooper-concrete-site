import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { RESIDENTIAL_SERVICES, RESIDENTIAL_CITIES, type ResidentialService } from "@/lib/data/florida-data"
import { getKeywordString } from "@/lib/data/keyword-helpers"
import { asset } from "@/lib/media"

export const metadata = {
  title: "Residential Service Areas in Florida",
  description:
    "Find residential concrete contractors near you in Florida. Driveways, patios, foundations. Free estimates: (352) 234-4191.",
  alternates: {
    canonical: "https://www.hooperandsonsconcrete.com/residential-locations",
  },
  openGraph: {
    title: "Residential Concrete Service Areas | Hooper & Sons",
    description: "Residential concrete contractors across Florida. Driveways, patios, foundations. Free estimates.",
    url: "https://www.hooperandsonsconcrete.com/residential-locations",
    images: [
      {
        url: asset("/retail-construction.png"),
        width: 1200,
        height: 630,
        alt: "Residential Concrete Services by Hooper & Sons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "Residential Concrete Service Areas | Hooper & Sons",
    description: "Residential concrete contractors across Florida. Free estimates.",
    images: [asset("/retail-construction.png")],
  },
}

export default async function ResidentialLocationsPage() {
  const services = RESIDENTIAL_SERVICES

  const areas = RESIDENTIAL_CITIES.filter((city) => city?.city && city?.state).map((city) => ({
    slug: `${city.city.toLowerCase().replace(/\s+/g, "-")}-${city.state.toLowerCase()}`,
    city: city.city,
    state: city.state,
  }))

  // Limit displayed cities for page size optimization (KB compliance)
  const topCities = areas.slice(0, 15)
  const remainingCount = areas.length - 15

  const groupedServices = RESIDENTIAL_SERVICES.reduce((acc, s) => {
    acc[s.id] = s
    return acc
  }, {} as Record<string, ResidentialService>)

  const serviceIds = RESIDENTIAL_SERVICES.map((s) => s.id)

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": "https://www.hooperandsonsconcrete.com/residential-locations#collectionpage",
    name: "Residential Concrete Services - All Florida Locations",
    description: `Professional residential concrete construction services in ${areas.length} Florida cities`,
    url: "https://www.hooperandsonsconcrete.com/residential-locations",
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How soon can I get a quote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Usually within 24 hours of your request."
        }
      },
      {
        "@type": "Question",
        name: "What areas do you serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We cover all major cities and many smaller communities across Florida."
        }
      },
      {
        "@type": "Question",
        name: "Are your crews background checked?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, all team members are vetted and trained."
        }
      },
      {
        "@type": "Question",
        name: "Do you offer decorative and stamped concrete?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Absolutely! We specialize in decorative, stamped, and custom concrete work."
        }
      }
    ]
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
        name: "Residential Locations",
        item: "https://www.hooperandsonsconcrete.com/residential-locations"
      }
    ]
  }

  return (
    <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
  <Navigation />

  {/* Local brand color overrides so this page uses the navy brand blue */}
  <main style={{ ["--primary" as any]: "#204294", ["--secondary" as any]: "#204294" }}>
    {/* Unique Value Proposition Section */}
    <section className="relative overflow-hidden py-20">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={asset("/videos/hero header video of massive concrete slab job.mp4")}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 hero-gradient opacity-70" aria-hidden="true" />
      <div className="relative z-50 container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Find Residential Concrete Services Near You in Florida
          </h1>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Hooper & Sons Concrete is your trusted partner for driveways, patios, foundations, and decorative concrete in cities across Florida. We offer free estimates, expert advice, and a satisfaction guarantee for every homeowner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-6">
              <Link href="/contact">Get Your Free Estimate</Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent">
              <Link href="/residential-concrete">See All Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>

    {/* Trust & FAQ Section */}
    <section className="py-12 bg-muted/10 border-b border-border">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2 text-foreground">Why Choose Hooper & Sons?</h2>
          <p className="text-lg text-muted-foreground">Florida homeowners trust us for quality, reliability, and transparent pricing.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div>
            <h3 className="font-semibold mb-2 text-primary">Licensed & Insured</h3>
            <p className="text-muted-foreground text-sm">We are fully licensed and insured for all residential concrete work in Florida.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-primary">Free, Fast Estimates</h3>
            <p className="text-muted-foreground text-sm">Get a detailed quote within 24 hours. No obligation, no hidden fees.</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-primary">Satisfaction Guarantee</h3>
            <p className="text-muted-foreground text-sm">We stand behind our work with a satisfaction guarantee on every project.</p>
          </div>
        </div>
        <div className="mt-10">
          <h3 className="font-semibold mb-2 text-primary">Frequently Asked Questions</h3>
          <ul className="text-muted-foreground text-sm list-disc pl-5 space-y-2">
            <li>How soon can I get a quote? <span className="text-foreground">Usually within 24 hours of your request.</span></li>
            <li>What areas do you serve? <span className="text-foreground">We cover all major cities and many smaller communities across Florida.</span></li>
            <li>Are your crews background checked? <span className="text-foreground">Yes, all team members are vetted and trained.</span></li>
            <li>Do you offer decorative and stamped concrete? <span className="text-foreground">Absolutely! We specialize in decorative, stamped, and custom concrete work.</span></li>
          </ul>
        </div>
      </div>
    </section>

        {/* Browse by Service — hub links guarantee every location leaf is reachable */}
        <section className="py-16 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-foreground mb-3">Browse by Residential Service</h2>
              <p className="text-muted-foreground">
                Every service links to all {areas.length} Florida service areas.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-5xl mx-auto">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/residential-locations/${service.id}`}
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
              <h2 className="text-4xl font-bold text-foreground mb-4">Residential Service Areas</h2>
              <p className="text-xl text-muted-foreground">
                We serve {areas.length} cities across Florida with comprehensive residential concrete services
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {topCities.map((area) => (
                <div
                  key={area.slug}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-foreground mb-4">
                    {area.city}, {area.state}
                  </h3>
                  <div className="space-y-3">
                    {serviceIds.map((serviceId) => {
                      const service = groupedServices[serviceId]
                      if (!service) return null
                      return (
                        <div key={serviceId}>
                          <div className="text-sm font-semibold text-foreground mb-1">{service.name}</div>
                          <div className="space-y-1">
                            {service.keywords.map((keyword, kidx) => {
                              const keywordStr = getKeywordString(keyword)
                              return (
                                <Link
                                  key={`${serviceId}-${kidx}-${area.slug}`}
                                  href={`/residential-locations/${serviceId}/${keywordStr.toLowerCase().replace(/\s+/g, "-")}/${area.slug}`}
                                  className="block text-sm text-secondary hover:underline"
                                >
                                  {keywordStr} in {area.city}
                                </Link>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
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
              <h2 className="text-4xl font-bold text-foreground mb-4">Residential Concrete Services</h2>
              <p className="text-xl text-muted-foreground">
                Quality concrete construction solutions for homeowners throughout Florida
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {serviceIds.slice(0, 6).map((serviceId) => {
                const serviceData = groupedServices[serviceId]
                const keywords = serviceData?.keywords || []

                if (!serviceData?.name) return null

                return (
                  <div
                    key={serviceId}
                    className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="text-xl font-bold text-secondary mb-3">{serviceData.name}</h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      Professional {serviceData.name.toLowerCase()} services for Florida homeowners with{" "}
                      {keywords.length} specialized approaches.
                    </p>
                    <div className="space-y-1">
                      {keywords.slice(0, 3).map((keyword, index) => {
                        const keywordStr = getKeywordString(keyword)
                        return (
                          <div key={index} className="text-xs text-muted-foreground">
                            • {keywordStr}
                          </div>
                        )
                      })}
                      {keywords.length > 3 && (
                        <div className="text-xs text-muted-foreground">+ {keywords.length - 3} more specialties</div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Transform Your Home with Quality Concrete</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contact Hooper & Sons today for professional residential concrete services in your Florida city. We
              provide free estimates and expert consultation for all home projects.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary bg-transparent"
              >
                <Link href="/contact">Get Free Estimate</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary bg-transparent"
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
