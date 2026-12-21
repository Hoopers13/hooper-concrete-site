import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { asset } from "@/lib/media"

export const metadata = {
  title: "About Us",
  description:
    "Family-owned Florida concrete company with 20+ years experience. Commercial & residential projects. Licensed & insured.",
  openGraph: {
    title: "About Hooper & Sons - Florida Concrete Company",
    description:
      "Family-owned Florida concrete company with 20+ years experience. Commercial & residential projects.",
    url: "https://www.hooperandsonsconcrete.com/about",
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
    title: "About Hooper & Sons - Florida Concrete Company",
    description:
      "Family-owned Florida concrete company with 20+ years experience.",
    images: [asset("/retail-construction.png")],
  },
  alternates: {
  canonical: "https://www.hooperandsonsconcrete.com/about",
  },
}

export default function AboutPage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.hooperandsonsconcrete.com/#organization",
    name: "Hooper & Sons",
    alternateName: "Hooper and Sons Concrete Construction",
    description:
      "Florida's premier concrete construction company with over 20 years of experience. Family-owned business specializing in commercial tilt-up construction and residential concrete services.",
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
    serviceArea: {
      "@type": "State",
      name: "Florida",
    },
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 25,
      maxValue: 50,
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
        name: "Who is Hooper & Sons and what do they do?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hooper & Sons is a Florida concrete contractor specializing in commercial tilt-up construction, industrial concrete work, and residential services including driveways, foundations, and patios.",
        },
      },
      {
        "@type": "Question",
        name: "What concrete projects does Hooper & Sons handle?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Our team handles commercial and residential concrete projects across Florida, with scopes that range from structural work to driveways and patios.",
        },
      },
      {
        "@type": "Question",
        name: "Is Hooper & Sons a family-owned business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Hooper & Sons is a family-owned business. Our team gives commercial and residential projects personal attention from planning through completion.",
        },
      },
      {
        "@type": "Question",
        name: "What makes Hooper & Sons different from other concrete contractors?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hooper & Sons combines over 20 years of experience with family-owned values, delivering both large-scale commercial projects and residential work with the same attention to quality, safety, and customer satisfaction. We're fully licensed, insured, and serve all of Florida.",
        },
      },
      {
        "@type": "Question",
        name: "Where does Hooper & Sons provide concrete construction services?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Hooper & Sons provides concrete construction services throughout the entire state of Florida. We serve both commercial and residential clients in all major cities and surrounding areas across Florida.",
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
        name: "About Us",
        item: "https://www.hooperandsonsconcrete.com/about",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 hero-gradient" style={{ opacity: 0.45 }} aria-hidden="true" />
          <div className="container mx-auto px-4 relative z-50">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                About <span className="text-primary">Hooper & Sons</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Hooper & Sons works on concrete construction projects across Florida.
                From large commercial developments to residential installations, we
                build with precision, pride, and unwavering commitment to quality.
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <span className="bg-primary/10 text-foreground px-4 py-2 rounded-full text-sm font-semibold border border-primary/20">
                  📜 Licensed & Insured
                </span>
                <span className="bg-primary/10 text-foreground px-4 py-2 rounded-full text-sm font-semibold border border-primary/20">
                  ⭐ 20+ Years Experience
                </span>
                <span className="bg-primary/10 text-foreground px-4 py-2 rounded-full text-sm font-semibold border border-primary/20">
                  📞 (352) 234-4191
                </span>
              </div>
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                <Link href="/contact">Work With Us</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Hooper & Sons is a family business focused on concrete construction with integrity and craftsmanship.
                    We handle commercial and residential work throughout Florida.
                  </p>
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Our family-led team gives each project personal attention, from the first scope discussion
                    through the final walkthrough.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    From our headquarters in Florida, we serve clients throughout the state, handling everything from
                    large-scale commercial tilt-up construction to custom residential concrete work. Our commitment to
                    quality, safety, and customer satisfaction remains unchanged since day one.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-primary/10 to-secondary/5 rounded-lg p-8 h-96 flex items-center justify-center">
                  <img
                    src={asset("/family-concrete-team.png")}
                    alt="Hooper & Sons Team"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
              <p className="text-xl text-muted-foreground">
                The principles that guide every project and client relationship
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary-foreground">Q</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Quality Craftsmanship</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We never compromise on quality. Every project is executed with meticulous attention to detail, using
                  premium materials and proven construction techniques that ensure lasting results.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-secondary-foreground">I</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Integrity</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Honest communication, transparent pricing, and reliable service are the foundation of our business. We
                  build lasting relationships through trust and accountability.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-accent-foreground">S</span>
                </div>
                <h3 className="text-xl font-bold mb-4">Safety First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  The safety of our team, clients, and communities is paramount. We maintain rigorous safety protocols
                  and continuously invest in training and equipment.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Expertise */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Expertise</h2>
              <p className="text-xl text-muted-foreground">
                Comprehensive concrete construction services across Florida
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">Commercial Construction</h3>
                <p className="text-muted-foreground mb-6">
                  We specialize in large-scale commercial and industrial concrete projects, working with developers,
                  general contractors, and property owners throughout Florida.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Tilt-up construction and precast installation
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Commercial foundations and structural concrete
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Industrial flooring and site concrete work
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    Parking structures and loading dock construction
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-2xl font-bold text-secondary mb-4">Residential Construction</h3>
                <p className="text-muted-foreground mb-6">
                  From custom homes to everyday residential needs, we bring the same level of professionalism and
                  quality to every homeowner project.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Driveways, walkways, and decorative concrete
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Residential foundations and structural work
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Pool decks, patios, and outdoor living spaces
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                    Concrete repairs and restoration services
                  </li>
                </ul>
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
                The advantages of working with Florida's premier concrete construction company
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">20+</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Years of Experience</h3>
                <p className="text-sm text-muted-foreground">
                  Over two decades of concrete construction expertise across Florida.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-secondary-foreground">L&I</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Licensed & Insured</h3>
                <p className="text-sm text-muted-foreground">
                  Fully licensed and insured for your protection and peace of mind.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-accent-foreground">FL</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Statewide Service</h3>
                <p className="text-sm text-muted-foreground">
                  Serving communities throughout Florida with professional service.
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary-foreground">24/7</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Responsive Service</h3>
                <p className="text-sm text-muted-foreground">
                  Quick response times and clear communication throughout your project.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">About Hooper & Sons FAQ</h2>
              <p className="text-xl text-muted-foreground">
                Common questions about our company and concrete construction services
              </p>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">Who is Hooper & Sons and what do they do?</h3>
                <p className="text-muted-foreground">
                  Hooper & Sons is a Florida concrete construction company. We
                  specialize in commercial tilt-up construction, industrial concrete work, and residential concrete
                  services including driveways, foundations, and patios throughout Florida.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">What concrete projects does Hooper & Sons handle?</h3>
                <p className="text-muted-foreground">
                  Our team handles commercial and residential concrete projects across Florida, with scopes that range
                  from structural work to driveways and patios.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">Is Hooper & Sons a family-owned business?</h3>
                <p className="text-muted-foreground">
                  Yes, Hooper & Sons is a family-owned business. Our team gives commercial and residential
                  projects personal attention from planning through completion.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  What makes Hooper & Sons different from other concrete contractors?
                </h3>
                <p className="text-muted-foreground">
                  Hooper & Sons combines over 20 years of experience with family-owned values, delivering both
                  large-scale commercial projects and residential work with the same attention to quality, safety, and
                  customer satisfaction. We're fully licensed, insured, and serve all of Florida.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Where does Hooper & Sons provide concrete construction services?
                </h3>
                <p className="text-muted-foreground">
                  Hooper & Sons provides concrete construction services throughout the entire state of Florida. We serve
                  both commercial and residential clients in all major cities and surrounding areas across Florida.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Work with Florida's Best?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Experience the Hooper & Sons difference on your next concrete construction project. Contact us today for a
              consultation and see why we're Florida's trusted choice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
                <Link href="/contact">Get Started Today</Link>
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
