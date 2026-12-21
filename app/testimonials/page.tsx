import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { asset } from "@/lib/media"

export const metadata = {
  title: "Why Clients Choose Us",
  description:
    "Learn how Hooper & Sons approaches commercial and residential concrete projects in Florida, and share your experience with our team.",
  openGraph: {
    title: "Why Clients Choose Hooper & Sons",
    description:
      "Explore our concrete services, project approach, and ways to share feedback.",
    url: "https://www.hooperandsonsconcrete.com/testimonials",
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
    title: "Why Clients Choose Hooper & Sons",
    description:
      "Explore our concrete services, project approach, and ways to share feedback.",
    images: [asset("/retail-construction.png")],
    creator: "@hooperandsons",
  },
  alternates: {
  canonical: "https://www.hooperandsonsconcrete.com/testimonials",
  },
}

export default function TestimonialsPage() {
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
        name: "Why Clients Choose Us",
        item: "https://www.hooperandsonsconcrete.com/testimonials",
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <Navigation />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0 hero-gradient" style={{ opacity: 0.45 }} aria-hidden="true" />
          <div className="container mx-auto px-4 relative z-50">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
                Why Clients <span className="text-primary">Choose Us</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                See how Hooper & Sons approaches commercial and residential concrete projects in Florida,
                and share your own experience with our team.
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
                <Link href="/contact">Discuss Your Project</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Clients Choose Us — honest value props, no fabricated reviews */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Why Clients Choose Hooper & Sons</h2>
              <p className="text-xl text-muted-foreground">
                Two decades of dependable concrete construction across Florida
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {[
                {
                  title: "Licensed & Insured",
                  body: "Fully licensed and insured for commercial and residential concrete work throughout Florida.",
                },
                {
                  title: "20+ Years of Experience",
                  body: "Two decades pouring, finishing, and repairing concrete for developers, contractors, and homeowners.",
                },
                {
                  title: "Commercial & Residential",
                  body: "From tilt-up warehouses and retail pads to driveways, patios, and foundations.",
                },
                {
                  title: "On-Time, On-Budget",
                  body: "Clear scopes and realistic schedules so your project stays predictable from pour to finish.",
                },
                {
                  title: "Statewide Service Area",
                  body: "Serving cities across Florida, from the Tampa Bay area to South and Central Florida.",
                },
                {
                  title: "Free, No-Pressure Quotes",
                  body: "Tell us about your project and get a detailed estimate with no obligation.",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-semibold text-foreground text-lg mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.body}</p>
                </div>
              ))}
            </div>

            <div className="max-w-3xl mx-auto text-center mt-16 bg-muted/30 border border-border rounded-lg p-8">
              <h3 className="text-2xl font-bold text-foreground mb-3">Worked with us? Share your experience</h3>
              <p className="text-muted-foreground mb-6">
                We're proud of every project and would love to hear how yours went. Your feedback helps other Florida
                property owners choose with confidence.
              </p>
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
                <Link href="/contact">Leave Feedback</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Commitment</h2>
              <p className="text-xl text-muted-foreground">What every Hooper & Sons client can count on</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">20+</div>
                <div className="text-lg font-semibold mb-1">Years Experience</div>
                <div className="text-sm text-muted-foreground">Across commercial and residential work</div>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">✓</div>
                <div className="text-lg font-semibold mb-1">Licensed & Insured</div>
                <div className="text-sm text-muted-foreground">Commercial and residential</div>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">FL</div>
                <div className="text-lg font-semibold mb-1">Statewide Service</div>
                <div className="text-sm text-muted-foreground">Cities across Florida</div>
              </div>

              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">Free</div>
                <div className="text-lg font-semibold mb-1">Project Estimates</div>
                <div className="text-sm text-muted-foreground">No-obligation quotes</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Experience the Hooper & Sons Difference?</h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contact us today for your free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild className="text-lg px-8 py-6">
                <Link href="/contact">Get Your Free Quote</Link>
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
