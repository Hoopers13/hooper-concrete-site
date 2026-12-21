import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { COMMERCIAL_SERVICES } from "@/lib/data/florida-data"
import { KEEP_COMMERCIAL_HUBS } from "@/lib/seo/indexable-services"
import { PRIORITY_ARTICLES } from "@/lib/content/priority-articles"
import { PriorityArticleView } from "@/components/priority-article"
import { asset } from "@/lib/media"

const SITE = "https://www.hooperandsonsconcrete.com"

export const dynamicParams = false

export async function generateStaticParams() {
  return [...KEEP_COMMERCIAL_HUBS].map((service) => ({ service }))
}

export async function generateMetadata({
  params: paramsPromise,
}: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const params = await paramsPromise
  const service = COMMERCIAL_SERVICES.find((s) => s.id === params.service)
  if (!service) return { title: "Page Not Found" }

  const article = PRIORITY_ARTICLES[service.id]
  const title = article?.title ?? `${service.name} in Florida`
  const description = article?.description ?? `${service.name} by Hooper & Sons. Licensed and insured. Free quotes: (352) 234-4191.`

  return {
    title,
    description,
    alternates: { canonical: `${SITE}/commercial-locations/${service.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE}/commercial-locations/${service.id}`,
      images: [{ url: asset("/retail-construction.png"), width: 1200, height: 630, alt: `${service.name} by Hooper & Sons` }],
      type: "website",
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title, description, images: [asset("/retail-construction.png")] },
    robots: { index: true, follow: true },
  }
}

export default async function CommercialServiceHubPage({
  params: paramsPromise,
}: { params: Promise<{ service: string }> }) {
  const params = await paramsPromise
  const service = COMMERCIAL_SERVICES.find((s) => s.id === params.service)
  if (!service) notFound()

  const hubUrl = `${SITE}/commercial-locations/${service.id}`
  const article = PRIORITY_ARTICLES[service.id]
  const hubFaqs = article?.faqs ?? []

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
              { "@type": "ListItem", position: 2, name: "Commercial Concrete", item: `${SITE}/commercial-concrete` },
              { "@type": "ListItem", position: 3, name: service.name, item: hubUrl },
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
            description: article?.description ?? `${service.name} by Hooper & Sons in Florida`,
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
          <h1 className="text-5xl font-bold mb-6">{article?.h1 ?? service.name}</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            {article?.lede ?? `Hooper & Sons delivers ${service.name.toLowerCase()} for commercial properties in Florida.`}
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
          <Link href="/commercial-concrete" className="text-primary hover:underline">
            ← Commercial concrete
          </Link>
        </nav>

        <section className="max-w-4xl">
          <h2 className="text-3xl font-bold mb-4">{service.name} in Florida</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              {service.description
                ? service.description
                : `Hooper & Sons delivers ${service.name.toLowerCase()} for commercial properties throughout Florida. Every project is engineered for the loads it will carry and the heat, humidity, and storm cycles it must survive.`}
            </p>
            <p>
              We work statewide from Brooksville with licensed, insured crews and more than 20 years of
              commercial concrete experience. From site evaluation and sub-base preparation through reinforcement,
              pouring, finishing, and curing, we control the details that decide whether concrete lasts three years or
              thirty.{service.typicalClients && service.typicalClients.length > 0
                ? ` Our ${service.name.toLowerCase()} clients include ${service.typicalClients.join(", ")}.`
                : ""}
              {service.averageProjectSize ? ` Typical project size: ${service.averageProjectSize}.` : ""}
            </p>
          </div>
        </section>

        {article ? <PriorityArticleView article={article} currentPath={`/commercial-locations/${service.id}`} /> : null}

        <section>
          <h2 className="text-2xl font-bold mb-4">Other commercial services</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {COMMERCIAL_SERVICES.filter((s) => s.id !== service.id && KEEP_COMMERCIAL_HUBS.has(s.id)).map((s) => (
              <li key={s.id}>
                <Link href={`/commercial-locations/${s.id}`} className="text-primary hover:underline text-sm">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <section className="bg-primary text-primary-foreground py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Get a Free {service.name} Quote</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Licensed, insured, and backed by 20+ years of Florida commercial concrete experience.
          </p>
          <Link
            href="/contact"
            className="bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-accent/90 transition-colors"
          >
            Request Online Quote
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
