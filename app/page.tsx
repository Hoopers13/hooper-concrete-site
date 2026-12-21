import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { asset } from "@/lib/media"

export const metadata = {
  title: "Hooper & Sons | Florida Concrete Contractor",
  description:
    "Florida concrete contractor: tilt-up, foundations, driveways. 20+ yrs, licensed & insured. Free quotes: (352) 234-4191.",
  openGraph: {
    title: "Hooper & Sons | Florida Concrete Contractor",
    description:
      "Florida concrete contractor with 20+ years experience. Licensed & insured. Get your free quote today.",
    url: "https://www.hooperandsonsconcrete.com",
    siteName: "Hooper & Sons",
    images: [
      {
        url: asset("/retail-construction.png"),
        width: 1200,
        height: 630,
        alt: "Retail Construction by Hooper & Sons",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hooper & Sons | Florida Concrete Contractor",
    description: "Florida concrete contractor with 20+ years experience. Licensed & insured.",
    images: [asset("/retail-construction.png")],
  },
  alternates: {
  canonical: "https://www.hooperandsonsconcrete.com",
  },
}

export default function HomePage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.hooperandsonsconcrete.com/#organization",
    name: "Hooper & Sons",
    alternateName: "Hooper and Sons Concrete Construction",
    description:
      "Premier concrete construction company serving Florida with commercial and residential services including tilt-up construction, foundations, driveways, and sidewalks.",
    image: ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
    logo: "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
    url: "https://www.hooperandsonsconcrete.com",
    telephone: "(352) 234-4191",
    email: "estimating@hooperandsonsconcrete.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "16297 Cortez Blvd",
      addressLocality: "Brooksville",
      addressRegion: "FL",
      postalCode: "34601",
      addressCountry: "US",
    },
    serviceArea: [
      {
        "@type": "State",
        name: "Florida",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Concrete Construction Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial Concrete Construction",
            description: "Tilt-up construction, commercial foundations, and industrial concrete work",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Concrete Construction",
            description: "Driveways, sidewalks, patios, and residential foundations",
          },
        },
      ],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00",
      },
    ],
    paymentAccepted: "Cash, Check, Credit Card, Financing Available",
    priceRange: "$$",
    sameAs: ["https://www.facebook.com/hooperandsons", "https://www.linkedin.com/company/hooperandsons"],
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What types of concrete construction services do you provide?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We provide comprehensive concrete construction services including commercial tilt-up construction, industrial foundations, residential driveways, sidewalks, patios, pool decks, and structural concrete work throughout Florida.",
        },
      },
      {
        "@type": "Question",
        name: "What experience does the Hooper & Sons team bring?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our team works on both commercial and residential concrete projects, from foundations and tilt-up construction to driveways and patios.",
        },
      },
      {
        "@type": "Question",
        name: "Do you provide free estimates for concrete projects?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we provide free, no-obligation estimates for all concrete construction projects. Contact us at (352) 234-4191 or through our website to schedule your free estimate.",
        },
      },
      {
        "@type": "Question",
        name: "What areas in Florida do you serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We provide concrete construction services throughout the state of Florida, serving both commercial and residential clients in all major cities and surrounding areas.",
        },
      },
    ],
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.hooperandsonsconcrete.com",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          {/* Background video */}
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={asset("/videos/hero%20header%20video%20of%20warehouse%20concrete%20job.mp4")}
            poster={asset("/modern-warehouse-tilt-up.webp")}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          {/* Gradient overlay for readability */}
          <div className="absolute inset-0 hero-gradient" style={{ opacity: 0.45 }} aria-hidden="true" />

          <div className="container mx-auto px-4 relative z-50">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h1
                className="text-5xl md:text-6xl font-bold text-white mb-6"
                style={{ textShadow: '0 6px 18px rgba(0,0,0,0.6)', color: 'white' }}
              >
                Florida Concrete Contractor {' '}
                <span style={{ color: '#f5f5f5' }}>
                  — Commercial & Residential
                </span>
              </h1>

              <p className="text-xl text-white mb-8 leading-relaxed" style={{ textShadow: '0 3px 10px rgba(0,0,0,0.5)' }}>
                Hooper & Sons delivers concrete construction across Florida.
                From multi-million dollar tilt-up buildings and commercial foundations to residential driveways
                and patios — with licensed, insured crews and a focus on clear project scopes.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <span>Licensed & Insured</span>
                </div>
                <div className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span>Commercial & Residential</span>
                </div>
                <div className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span>Free Project Estimates</span>
                </div>
                <div className="flex items-center gap-2 bg-card border border-border rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full" />
                  <span>Florida-Based Team</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 relative">
                  <Link href="/contact">
                    Get Free Estimate
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      FREE
                    </span>
                  </Link>
                </Button>

                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent">
                  <Link href="tel:3522344191">Call (352) 234-4191</Link>
                </Button>
              </div>

            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Comprehensive Concrete Solutions</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From large-scale commercial developments to residential projects, we deliver superior concrete
                construction services throughout Florida.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-bold text-primary mb-4">Commercial Construction</h3>
                <p className="text-muted-foreground mb-6">
                  Specialized in large-scale commercial and industrial concrete projects including tilt-up construction,
                  foundations, and structural concrete work.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Tilt-Up Construction
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Commercial Foundations
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Industrial Flooring
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Structural Concrete
                  </li>
                </ul>
                <Button asChild variant="outline">
                  <Link href="/commercial-concrete">Explore commercial concrete</Link>
                </Button>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 hover:shadow-lg transition-shadow">
                <h3 className="text-2xl font-bold text-secondary mb-4">Residential Construction</h3>
                <p className="text-muted-foreground mb-6">
                  Quality concrete work for homeowners including driveways, sidewalks, patios, and residential
                  foundations with attention to detail.
                </p>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Driveways & Walkways
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Residential Foundations
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Patios & Pool Decks
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Sidewalks & Curbing
                  </li>
                </ul>
                <Button asChild variant="outline">
                  <Link href="/residential-concrete">Explore residential concrete</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Hooper & Sons?</h2>
              <p className="text-xl text-muted-foreground">
                Two decades of excellence in concrete construction across Florida
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">20+</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Years Experience</h3>
                <p className="text-muted-foreground">
                  Over two decades of delivering exceptional concrete construction projects across Florida.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">C+R</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Project Types</h3>
                <p className="text-muted-foreground">
                  Commercial and residential concrete construction, from foundations to flatwork.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">FL</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Statewide Service</h3>
                <p className="text-muted-foreground">
                  Serving communities throughout Florida with professional, reliable concrete construction.
                </p>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold text-center mb-8">Licensed, Certified & Trusted</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600 font-bold text-sm">FL</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Florida Licensed Contractor</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-bold text-sm">FL</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Florida-Based</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-purple-600 font-bold text-sm">L&I</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Fully Insured</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-yellow-600 font-bold text-sm">EST</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Free Estimates</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-muted-foreground">
                Get answers to common questions about our concrete construction services
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  What types of concrete construction services do you provide?
                </h3>
                <p className="text-muted-foreground">
                  We provide comprehensive concrete construction services including commercial tilt-up construction,
                  industrial foundations, residential driveways, sidewalks, patios, pool decks, and structural concrete
                  work throughout Florida.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">What experience does the Hooper & Sons team bring?</h3>
                <p className="text-muted-foreground">
                  Our team works on both commercial and residential concrete projects, from foundations and tilt-up
                  construction to driveways and patios.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Do you provide free estimates for concrete projects?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we provide free, no-obligation estimates for all concrete construction projects. Contact us at
                  (352) 234-4191 or through our website to schedule your free estimate.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">What areas in Florida do you serve?</h3>
                <p className="text-muted-foreground">
                  We provide concrete construction services throughout the state of Florida, serving both commercial and
                  residential clients in all major cities and surrounding areas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Get a free, no-obligation estimate for your concrete construction project. We serve all of Florida with
              professional, reliable service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6 relative">
                <Link href="/contact">
                  Get Free Estimate Now
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Link href="tel:3522344191">Call (352) 234-4191</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
