import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { SEO_PAGES } from "@/lib/content/seo-service-pages"
import { asset } from "@/lib/media"

export const metadata = {
  title: "Residential Concrete Services",
  description:
    "Florida residential concrete: driveways, patios, foundations, pool decks. 20+ years experience. Free estimates: (352) 234-4191.",
  openGraph: {
    title: "Residential Concrete Services Florida | Hooper & Sons",
    description:
      "Professional residential concrete services in Florida. Driveways, sidewalks, patios, foundations, and pool decks. Quality craftsmanship with 20+ years experience.",
    url: "https://www.hooperandsonsconcrete.com/residential-concrete",
    images: [
      {
        url: asset("/retail-construction.png"),
        width: 1200,
        height: 630,
        alt: "Retail Construction by Hooper & Sons",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Residential Concrete Services Florida | Hooper & Sons",
    description:
      "Professional residential concrete services in Florida. Driveways, sidewalks, patios, foundations, and pool decks.",
  images: [asset("/retail-construction.png")],
  },
  alternates: {
  canonical: "https://www.hooperandsonsconcrete.com/residential-concrete",
  },
}

export default function ResidentialConcretePage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hooperandsonsconcrete.com/residential-concrete#service",
    name: "Residential Concrete Construction",
    alternateName: "Residential Concrete Services Florida",
    description:
      "Professional residential concrete services including driveways, sidewalks, patios, foundations, and pool decks throughout Florida.",
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://www.hooperandsonsconcrete.com/#organization",
      name: "Hooper & Sons",
      image: ["https://www.hooperandsonsconcrete.com/retail-construction.png"],
      logo: "https://www.hooperandsonsconcrete.com/Hooper-and-Sons-Concrete-01.png",
      telephone: "(352) 234-4191",
      url: "https://www.hooperandsonsconcrete.com",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        streetAddress: "16297 Cortez Blvd",
        addressLocality: "Brooksville",
        addressRegion: "FL",
        postalCode: "34601",
        addressCountry: "US",
      },
    },
    serviceArea: {
      "@type": "State",
      name: "Florida",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Residential Concrete Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Concrete Driveways",
            description: "Beautiful and durable concrete driveways with decorative options available.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Residential Foundations",
            description: "Solid foundation construction for new homes and additions.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Patios & Pool Decks",
            description: "Custom concrete patios and pool decks with slip-resistant surfaces.",
          },
        },
      ],
    },
    areaServed: {
      "@type": "State",
      name: "Florida",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: "https://www.hooperandsonsconcrete.com/contact",
      servicePhone: "(352) 234-4191",
    },
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does a concrete driveway cost in Florida?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Concrete driveway costs in Florida typically range from $3,000 to $8,000 depending on size, design, and decorative options. We provide free estimates with detailed pricing for your specific project.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to install a residential concrete driveway?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Most residential concrete driveways take 2-5 days to complete, including excavation, forming, pouring, and finishing. Weather conditions and decorative options may affect the timeline.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer decorative concrete options for residential projects?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we offer various decorative concrete options including stamped patterns, colored concrete, and textured finishes to enhance your home's curb appeal and match your architectural style.",
        },
      },
      {
        "@type": "Question",
        name: "How long should I wait before using my new concrete driveway?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can typically walk on new concrete after 24-48 hours, but should wait at least 7 days before driving on it. We provide specific care instructions for optimal curing and longevity.",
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Residential Concrete Services",
        item: "https://www.hooperandsonsconcrete.com/residential-concrete",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <video
            className="absolute inset-0 w-full h-full object-cover"
            src={asset("/videos/hero%20header%20video%20of%20massive%20concrete%20slab%20job.mp4")}
            poster={asset("/modern-warehouse-tilt-up.png")}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <div className="absolute inset-0 hero-gradient" style={{ opacity: 0.45 }} aria-hidden="true" />

          <div className="container mx-auto px-4 relative z-50">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                Residential Concrete Services in Florida
              </h1>
              <p className="text-xl text-white mb-8 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                Transform your home with professional concrete construction. From beautiful driveways to durable
                foundations, we bring quality craftsmanship and attention to detail to every residential project.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
                  📜 Licensed & Insured
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
                  ⭐ 20+ Years Experience
                </span>
                <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold border border-white/30">
                  📞 (352) 234-4191
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-lg px-8 py-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <Link href="/contact">Get Free Estimate</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <Link href="/gallery">View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Residential Concrete Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Complete concrete solutions for homeowners throughout Florida, combining functionality with aesthetic
                appeal.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-secondary mb-3">Driveways & Walkways</h3>
                <p className="text-muted-foreground mb-4">
                  Beautiful and durable concrete driveways and walkways that enhance your home's curb appeal while
                  providing long-lasting functionality.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Standard concrete driveways</li>
                  <li>• Decorative stamped patterns</li>
                  <li>• Colored concrete options</li>
                  <li>• Walkway connections</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-secondary mb-3">Residential Foundations</h3>
                <p className="text-muted-foreground mb-4">
                  Solid foundation construction for new homes, additions, and renovations with proper engineering and
                  local code compliance.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Slab-on-grade foundations</li>
                  <li>• Stem wall foundations</li>
                  <li>• Basement foundations</li>
                  <li>• Foundation repairs</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-secondary mb-3">Patios & Pool Decks</h3>
                <p className="text-muted-foreground mb-4">
                  Custom concrete patios and pool decks designed for Florida's climate with slip-resistant surfaces and
                  attractive finishes.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Pool deck construction</li>
                  <li>• Patio installations</li>
                  <li>• Decorative finishes</li>
                  <li>• Non-slip surfaces</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-secondary mb-3">Sidewalks & Curbing</h3>
                <p className="text-muted-foreground mb-4">
                  Professional sidewalk installation and decorative curbing to complete your property's concrete
                  features with seamless integration.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Front walkways</li>
                  <li>• Side yard paths</li>
                  <li>• Decorative borders</li>
                  <li>• ADA compliant ramps</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-secondary mb-3">Outdoor Living Spaces</h3>
                <p className="text-muted-foreground mb-4">
                  Create beautiful outdoor entertainment areas with custom concrete features including fire pit pads,
                  outdoor kitchens, and seating areas.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Fire pit foundations</li>
                  <li>• Outdoor kitchen slabs</li>
                  <li>• Seating walls</li>
                  <li>• Garden borders</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-secondary mb-3">Concrete Repairs</h3>
                <p className="text-muted-foreground mb-4">
                  Professional concrete repair services to restore and maintain your existing concrete surfaces with
                  quality materials and techniques.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Crack repairs</li>
                  <li>• Surface restoration</li>
                  <li>• Joint sealing</li>
                  <li>• Concrete resurfacing</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 border-y border-border" aria-labelledby="residential-guides-heading">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 id="residential-guides-heading" className="text-3xl font-bold mb-3">Explore each concrete project</h2>
            <p className="text-muted-foreground mb-7">Detailed scope and planning guidance for the work we discuss with homeowners and project teams.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SEO_PAGES.filter(page => page.parent === "/residential-concrete").map(page => (
                <Link key={page.slug} href={`/${page.slug}`} className="block rounded-lg border border-border p-5 hover:border-primary hover:shadow-sm transition-colors">
                  <span className="font-semibold text-primary">{page.title}</span>
                  <span className="block text-sm text-muted-foreground mt-2">{page.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Concrete for Your Home?</h2>
              <p className="text-xl text-muted-foreground">
                Discover the advantages of professional concrete construction for residential projects
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">💪</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Durability</h3>
                <p className="text-muted-foreground">
                  Concrete construction provides long-lasting results that withstand Florida's weather conditions and
                  heavy use.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">🏠</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Property Value</h3>
                <p className="text-muted-foreground">
                  Quality concrete work increases your home's value and enhances curb appeal with professional
                  craftsmanship.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">🎨</span>
                </div>
                <h3 className="text-xl font-bold mb-2">Design Options</h3>
                <p className="text-muted-foreground">
                  Multiple finish options including stamped patterns, colors, and textures to match your home's style.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Residential Construction Process</h2>
              <p className="text-xl text-muted-foreground">
                Simple, straightforward process from consultation to completion
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-secondary-foreground">1</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Free Consultation</h3>
                <p className="text-sm text-muted-foreground">
                  On-site visit to assess your project needs and provide detailed recommendations.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-secondary-foreground">2</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Design & Planning</h3>
                <p className="text-sm text-muted-foreground">
                  Custom design options and project planning with material selection and timeline.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-secondary-foreground">3</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Professional Installation</h3>
                <p className="text-sm text-muted-foreground">
                  Expert concrete construction with attention to detail and quality craftsmanship.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-secondary-foreground">4</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Final Walkthrough</h3>
                <p className="text-sm text-muted-foreground">
                  Project completion review and cleanup with care instructions for your new concrete.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Residential Concrete FAQ</h2>
              <p className="text-xl text-muted-foreground">Common questions about our residential concrete services</p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  How much does a concrete driveway cost in Florida?
                </h3>
                <p className="text-muted-foreground">
                  Concrete driveway costs in Florida typically range from $3,000 to $8,000 depending on size, design,
                  and decorative options. We provide free estimates with detailed pricing for your specific project.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  How long does it take to install a residential concrete driveway?
                </h3>
                <p className="text-muted-foreground">
                  Most residential concrete driveways take 2-5 days to complete, including excavation, forming, pouring,
                  and finishing. Weather conditions and decorative options may affect the timeline.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Do you offer decorative concrete options for residential projects?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we offer various decorative concrete options including stamped patterns, colored concrete, and
                  textured finishes to enhance your home's curb appeal and match your architectural style.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  How long should I wait before using my new concrete driveway?
                </h3>
                <p className="text-muted-foreground">
                  You can typically walk on new concrete after 24-48 hours, but should wait at least 7 days before
                  driving on it. We provide specific care instructions for optimal curing and longevity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Transform Your Home with Quality Concrete</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Ready to enhance your property with professional concrete construction? Contact us today for a free
              consultation and estimate.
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
