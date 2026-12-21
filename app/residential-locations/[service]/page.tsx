import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { RESIDENTIAL_SERVICES, RESIDENTIAL_CITIES } from "@/lib/data/florida-data"
import { getKeywordString } from "@/lib/data/keyword-helpers"
import { drawFaqs, drawBenefits, type SlotContext } from "@/lib/seo/pseo-engine"
import { asset } from "@/lib/media"

const SITE = "https://www.hooperandsonsconcrete.com"

export const dynamicParams = false

export async function generateStaticParams() {
  return []
}

export async function generateMetadata({
  params: paramsPromise,
}: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const params = await paramsPromise
  const service = RESIDENTIAL_SERVICES.find((s) => s.id === params.service)
  if (!service) return { title: "Page Not Found" }

  const title = `${service.name} Locations in Florida`
  const description = `${service.name} for homeowners across ${RESIDENTIAL_CITIES.length}+ Florida cities. Licensed & insured. Free estimates: (352) 234-4191.`

  return {
    title,
    description,
    alternates: { canonical: `${SITE}/residential-locations/${service.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE}/residential-locations/${service.id}`,
      images: [{ url: asset("/retail-construction.png"), width: 1200, height: 630, alt: `${service.name} by Hooper & Sons` }],
      type: "website",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title, description, images: [asset("/retail-construction.png")] },
    robots: { index: true, follow: true },
  }
}

export default async function ResidentialServiceHubPage({
  params: paramsPromise,
}: { params: Promise<{ service: string }> }) {
  const params = await paramsPromise
  const service = RESIDENTIAL_SERVICES.find((s) => s.id === params.service)
  if (!service) notFound()

  const hubUrl = `${SITE}/residential-locations/${service.id}`
  const keywords = service.keywords.map((k) => getKeywordString(k))

  const hubSeed = `residential-hub:${service.id}`
  const hubCtx: SlotContext = {
    keyword: service.name.toLowerCase(),
    keywordCap: service.name,
    service: service.name,
    city: "Florida",
    county: "Florida",
    state: "Florida",
    zip: "",
    population: "",
    audience: "homeowners",
    landmark: "",
    companyPhrase: "Hooper & Sons",
  }
  const hubBenefits = drawBenefits(hubCtx, hubSeed, 6)
  const hubFaqs = drawFaqs(hubCtx, hubSeed, 6)

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: hubFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE },
              { "@type": "ListItem", position: 2, name: "Residential Concrete", item: `${SITE}/residential-concrete` },
              { "@type": "ListItem", position: 3, name: "Residential Locations", item: `${SITE}/residential-locations` },
              { "@type": "ListItem", position: 4, name: service.name, item: hubUrl },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${hubUrl}#collectionpage`,
            name: `${service.name} — All Florida Locations`,
            description: `${service.name} service areas across ${RESIDENTIAL_CITIES.length} Florida cities`,
            url: hubUrl,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navigation />

      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">{service.name} Across Florida</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Hooper & Sons delivers {service.name.toLowerCase()} for homeowners in {RESIDENTIAL_CITIES.length} Florida
            cities.{service.averageProjectSize && ` Typical projects range ${service.averageProjectSize}.`} Licensed,
            insured, and ready to discuss your project.
          </p>
          <a
            href="tel:3522344191"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Call (352) 234-4191
          </a>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 py-16 space-y-12">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/residential-locations" className="text-primary hover:underline">
            ← All Residential Locations
          </Link>
        </nav>

        <section className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">Residential {service.name} in Florida</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              {service.description
                ? service.description
                : `Hooper & Sons delivers ${service.name.toLowerCase()} for homeowners throughout Florida. Every project is engineered for the loads it will carry and the heat, humidity, and storm cycles it must survive.`}
            </p>
            <p>
              We serve {RESIDENTIAL_CITIES.length} Florida cities with licensed, insured crews and more than 20 years of
              concrete experience. From site evaluation and sub-base preparation through reinforcement, pouring,
              finishing, and curing, we control the details that decide whether concrete lasts three years or thirty.
              {service.typicalUseCase && service.typicalUseCase.length > 0
                ? ` Common ${service.name.toLowerCase()} projects include ${service.typicalUseCase.join(", ")}.`
                : ""}
              {service.averageProjectSize ? ` Typical projects range ${service.averageProjectSize}.` : ""}
            </p>
          </div>
        </section>

        <section className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">Why Florida Homeowners Choose Hooper &amp; Sons</h2>
          <ul className="space-y-3">
            {hubBenefits.map((b, i) => (
              <li key={i} className="flex gap-3 text-muted-foreground leading-relaxed">
                <span className="text-primary font-bold mt-0.5">✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-2">{service.name} Service Areas</h2>
          <p className="text-muted-foreground mb-8">
            Select your city to see {service.name.toLowerCase()} details and a free estimate.
          </p>

          {keywords.map((kw) => (
            <div key={kw} className="mb-10">
              <h3 className="text-2xl font-semibold mb-4 capitalize">{kw} in Florida</h3>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {RESIDENTIAL_CITIES.map((city) => (
                  <li key={`${kw}-${city.slug}`}>
                    <Link
                      href={`/residential-locations/${service.id}/${kw.toLowerCase().replace(/\s+/g, "-")}/${city.slug}`}
                      className="text-primary hover:underline text-sm"
                    >
                      {kw} in {city.city}, {city.state}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {hubFaqs.map((f, i) => (
              <details key={i} className="group border border-border rounded-lg p-5">
                <summary className="cursor-pointer font-semibold text-foreground list-none flex justify-between items-center">
                  {f.question}
                  <span className="text-primary group-open:rotate-180 transition-transform">▾</span>
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Other Residential Services</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {RESIDENTIAL_SERVICES.filter((s) => s.id !== service.id).map((s) => (
              <li key={s.id}>
                <Link href={`/residential-locations/${s.id}`} className="text-primary hover:underline text-sm">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Get a Free {service.name} Estimate</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Licensed, insured, and backed by 20+ years of Florida concrete experience.
          </p>
          <Link
            href="/contact"
            className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Get Free Estimate
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
