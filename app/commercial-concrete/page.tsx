import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { SEO_PAGES } from "@/lib/content/seo-service-pages"
import { asset } from "@/lib/media"
export const metadata = {
  title: "Commercial Concrete Construction Florida",
  description:
    "Commercial concrete construction across Florida. Tilt-up buildings, foundations, industrial flooring, warehouse floors & more. Licensed, insured, 20+ years. Free quotes: (352) 234-4191.",
  openGraph: {
    title: "Commercial Concrete Construction Florida | Hooper & Sons",
    description:
      "Expert commercial concrete construction in Florida. Specializing in tilt-up buildings, foundations, industrial flooring, and structural concrete.",
    url: "https://www.hooperandsonsconcrete.com/commercial-concrete",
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
    title: "Commercial Concrete Construction Florida | Hooper & Sons",
    description:
      "Expert commercial concrete construction in Florida. Specializing in tilt-up buildings, foundations, industrial flooring.",
  images: [asset("/retail-construction.png")],
  },
  alternates: {
  canonical: "https://www.hooperandsonsconcrete.com/commercial-concrete",
  },
}

export default function CommercialConcretePage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hooperandsonsconcrete.com/commercial-concrete#service",
    name: "Commercial Concrete Construction",
    alternateName: "Commercial Concrete Services Florida",
    description:
      "Professional commercial concrete construction services including tilt-up construction, foundations, industrial flooring, and structural concrete work throughout Florida.",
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
      name: "Commercial Concrete Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Tilt-Up Construction",
            description:
              "Specialized tilt-up concrete construction for warehouses, distribution centers, and commercial buildings.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Commercial Foundations",
            description: "Deep foundations, spread footings, and structural concrete work for commercial buildings.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Industrial Flooring",
            description: "Heavy-duty concrete flooring systems for industrial applications and warehouses.",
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
        name: "What is tilt-up concrete construction?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tilt-up construction is a cost-effective method where concrete wall panels are cast horizontally on-site, then tilted up into position. This method is ideal for warehouses, distribution centers, and large commercial buildings, offering faster construction times and lower costs.",
        },
      },
      {
        "@type": "Question",
        name: "How long does commercial concrete construction take?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Commercial concrete project timelines vary based on size and complexity. Typical tilt-up warehouses take 3-6 months, while smaller commercial foundations may take 2-4 weeks. We provide detailed project schedules during the planning phase.",
        },
      },
      {
        "@type": "Question",
        name: "Do you handle large-scale commercial projects?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Hooper & Sons specializes in multi-million dollar commercial projects throughout Florida. We have the equipment, expertise, and bonding capacity to handle large-scale developments, industrial facilities, and complex commercial construction.",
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
        name: "Commercial Concrete Construction",
        item: "https://www.hooperandsonsconcrete.com/commercial-concrete",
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
            src={asset("/videos/hero%20header%20large%20concrete%20job.mp4")}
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
                Commercial Concrete Construction in Florida
              </h1>
              <p className="text-xl text-white mb-8 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                Trusted by developers and contractors across Florida for large-scale commercial concrete projects. From
                tilt-up construction to industrial foundations, we deliver precision and quality on every project.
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
                <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <Link href="/contact">Request Quote</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 py-6 bg-transparent text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]">
                  <Link href="/gallery">View Projects</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Commercial Concrete Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive concrete construction solutions for commercial and industrial projects throughout Florida.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Tilt-Up Construction</h3>
                <p className="text-muted-foreground mb-4">
                  Specialized tilt-up concrete construction for warehouses, distribution centers, and commercial
                  buildings. Cost-effective and efficient construction method.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Warehouse construction</li>
                  <li>• Distribution centers</li>
                  <li>• Manufacturing facilities</li>
                  <li>• Retail buildings</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Commercial Foundations</h3>
                <p className="text-muted-foreground mb-4">
                  Deep foundations, spread footings, and structural concrete work for commercial buildings and
                  industrial facilities.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Deep foundations</li>
                  <li>• Spread footings</li>
                  <li>• Grade beams</li>
                  <li>• Structural slabs</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Industrial Flooring</h3>
                <p className="text-muted-foreground mb-4">
                  Heavy-duty concrete flooring systems designed for industrial applications, warehouses, and
                  manufacturing facilities.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Reinforced concrete slabs</li>
                  <li>• Joint sealing</li>
                  <li>• Surface treatments</li>
                  <li>• Load-bearing floors</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Structural Concrete</h3>
                <p className="text-muted-foreground mb-4">
                  Reinforced concrete structures including beams, columns, and architectural concrete elements for
                  commercial projects.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Concrete beams</li>
                  <li>• Structural columns</li>
                  <li>• Architectural elements</li>
                  <li>• Precast installation</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Site Concrete</h3>
                <p className="text-muted-foreground mb-4">
                  Complete site concrete work including parking lots, loading docks, sidewalks, and exterior concrete
                  features.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Parking lots</li>
                  <li>• Loading docks</li>
                  <li>• Sidewalks</li>
                  <li>• Curbing</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Specialty Concrete</h3>
                <p className="text-muted-foreground mb-4">
                  Custom concrete solutions including decorative concrete, stamped concrete, and specialized
                  applications for unique projects.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Decorative concrete</li>
                  <li>• Stamped patterns</li>
                  <li>• Colored concrete</li>
                  <li>• Custom finishes</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Concrete Repair & Resurfacing</h3>
                <p className="text-muted-foreground mb-4">
                  Restore and extend the life of existing commercial concrete with professional repair and resurfacing services.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Crack repair & sealing</li>
                  <li>• Polymer overlays</li>
                  <li>• Surface grinding</li>
                  <li>• Structural repair</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">Warehouse Concrete Floors</h3>
                <p className="text-muted-foreground mb-4">
                  Engineered warehouse flooring designed for heavy equipment, forklift traffic, and industrial storage demands.
                </p>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Polished warehouse floors</li>
                  <li>• Sealed concrete</li>
                  <li>• Heavy-duty slabs</li>
                  <li>• Joint systems</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-14 border-y border-border" aria-labelledby="commercial-guides-heading">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 id="commercial-guides-heading" className="text-3xl font-bold mb-3">Commercial project scopes</h2>
            <p className="text-muted-foreground mb-7">Plan foundation and slab work around drawings, site logistics, and the facility's intended use.</p>
            <div className="grid md:grid-cols-2 gap-4">
              {SEO_PAGES.filter(page => page.parent === "/commercial-concrete").map(page => (
                <Link key={page.slug} href={`/${page.slug}`} className="block rounded-lg border border-border p-5 hover:border-primary hover:shadow-sm transition-colors">
                  <span className="font-semibold text-primary">{page.title}</span>
                  <span className="block text-sm text-muted-foreground mt-2">{page.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Commercial Construction Process</h2>
              <p className="text-xl text-muted-foreground">
                Streamlined project management from initial consultation to final completion
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-primary-foreground">1</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Project Consultation</h3>
                <p className="text-sm text-muted-foreground">
                  Initial site assessment and project planning with detailed specifications review.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-primary-foreground">2</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Design & Engineering</h3>
                <p className="text-sm text-muted-foreground">
                  Structural design coordination and engineering review for optimal construction methods.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-primary-foreground">3</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Construction</h3>
                <p className="text-sm text-muted-foreground">
                  Professional concrete construction with quality control and safety protocols.
                </p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-lg font-bold text-primary-foreground">4</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Project Completion</h3>
                <p className="text-sm text-muted-foreground">
                  Final inspection, cleanup, and project handover with documentation.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Commercial Concrete FAQ</h2>
              <p className="text-xl text-muted-foreground">
                Common questions about our commercial concrete construction services
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">What is tilt-up concrete construction?</h3>
                <p className="text-muted-foreground">
                  Tilt-up construction is a cost-effective method where concrete wall panels are cast horizontally
                  on-site, then tilted up into position. This method is ideal for warehouses, distribution centers, and
                  large commercial buildings, offering faster construction times and lower costs.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  How long does commercial concrete construction take?
                </h3>
                <p className="text-muted-foreground">
                  Commercial concrete project timelines vary based on size and complexity. Typical tilt-up warehouses
                  take 3-6 months, while smaller commercial foundations may take 2-4 weeks. We provide detailed project
                  schedules during the planning phase.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Do you handle large-scale commercial projects?
                </h3>
                <p className="text-muted-foreground">
                  Yes, Hooper & Sons specializes in multi-million dollar commercial projects throughout Florida. We have
                  the equipment, expertise, and bonding capacity to handle large-scale developments, industrial
                  facilities, and complex commercial construction.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Discuss Your Commercial Concrete Project?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contact us today for a comprehensive consultation and detailed project estimate. We work with developers,
              contractors, and property owners throughout Florida.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
                <Link href="/contact">Get Project Quote</Link>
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

        {/* Service Areas — Internal linking for On-Page SEO */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Commercial concrete services</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
              {[
                ["/concrete-contractor-tampa", "Concrete contractor in Tampa"],
                ["/commercial-locations/tilt-up-concrete-construction", "Tilt-up concrete construction"],
                ["/commercial-locations/commercial-cement-flooring", "Commercial concrete flooring"],
                ["/commercial-locations/commercial-concrete-leveling", "Commercial concrete leveling"],
                ["/commercial-locations/commercial-concrete-repair", "Commercial concrete repair"],
                ["/commercial-locations/warehouse-concrete-floor", "Warehouse concrete floors"],
              ].map(([href, label]) => (
                <Link key={href} href={href} className="text-primary hover:underline text-center py-2">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
