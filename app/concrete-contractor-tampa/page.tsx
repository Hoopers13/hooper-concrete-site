import type { Metadata } from "next"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { PriorityArticleView } from "@/components/priority-article"
import { TAMPA_ARTICLE } from "@/lib/content/priority-articles"
import { asset } from "@/lib/media"

const SITE = "https://www.hooperandsonsconcrete.com"
const PATH = "/concrete-contractor-tampa"

export const metadata: Metadata = {
  title: TAMPA_ARTICLE.title,
  description: TAMPA_ARTICLE.description,
  alternates: { canonical: `${SITE}${PATH}` },
  openGraph: {
    title: TAMPA_ARTICLE.title,
    description: TAMPA_ARTICLE.description,
    url: `${SITE}${PATH}`,
    images: [{ url: asset("/retail-construction.png"), width: 1200, height: 630, alt: "Concrete contractor in Tampa by Hooper & Sons" }],
    type: "website",
    locale: "en_US",
  },
}

export default function TampaConcretePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: TAMPA_ARTICLE.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Concrete contractor in Tampa, Florida",
            url: `${SITE}${PATH}`,
            areaServed: { "@type": "City", name: "Tampa, FL" },
            provider: {
              "@type": "LocalBusiness",
              name: "Hooper & Sons",
              telephone: "(352) 234-4191",
              address: {
                "@type": "PostalAddress",
                streetAddress: "16297 Cortez Blvd",
                addressLocality: "Brooksville",
                addressRegion: "FL",
                postalCode: "34601",
                addressCountry: "US",
              },
            },
          }),
        }}
      />
      <Navigation />
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">{TAMPA_ARTICLE.h1}</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">{TAMPA_ARTICLE.lede}</p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg text-lg font-semibold"
          >
            Get a Tampa quote
          </Link>
        </div>
      </section>
      <main className="max-w-7xl mx-auto px-4 py-16">
        <p className="text-sm text-muted-foreground mb-8">Updated September 29, 2026</p>
        <PriorityArticleView article={TAMPA_ARTICLE} currentPath={PATH} />
      </main>
      <Footer />
    </div>
  )
}
