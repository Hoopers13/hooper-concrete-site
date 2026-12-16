import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { SEO_PAGES, SEO_PAGE_BY_SLUG } from "@/lib/content/seo-service-pages"

const SITE = "https://www.hooperandsonsconcrete.com"
type Params = { slug: string }

export function generateStaticParams(): Params[] {
  return SEO_PAGES.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const page = SEO_PAGE_BY_SLUG[slug]
  if (!page) return {}
  const url = `${SITE}/${slug}`
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { title: page.title, description: page.description, url, type: page.kind === "guide" ? "article" : "website" },
  }
}

export default async function SeoServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const page = SEO_PAGE_BY_SLUG[slug]
  if (!page) notFound()
  const url = `${SITE}/${slug}`
  const parentLabel = page.parent === "/commercial-concrete" ? "Commercial concrete" : "Residential concrete"
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": page.kind === "guide" ? "Article" : "Service",
      name: page.title,
      headline: page.kind === "guide" ? page.h1 : undefined,
      description: page.description,
      url,
      provider: page.kind === "service" ? { "@id": `${SITE}/#organization` } : undefined,
      publisher: page.kind === "guide" ? { "@id": `${SITE}/#organization` } : undefined,
      areaServed: page.kind === "service" ? { "@type": "State", name: "Florida" } : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: parentLabel, item: `${SITE}${page.parent}` },
        { "@type": "ListItem", position: 3, name: page.h1, item: url },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {schema.map((item, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }} />)}
      <Navigation />
      <main>
        <section className="bg-primary text-primary-foreground py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            <nav aria-label="Breadcrumb" className="text-sm mb-7 text-primary-foreground/80">
              <Link href="/" className="underline">Home</Link> / <Link href={page.parent} className="underline">{parentLabel}</Link> / {page.kind === "guide" ? "Guide" : "Service"}
            </nav>
            <h1 className="text-4xl md:text-6xl font-bold max-w-4xl">{page.h1}</h1>
            <p className="text-lg md:text-xl mt-7 max-w-3xl leading-relaxed">{page.intro}</p>
            <Link href="/contact" className="inline-block mt-8 bg-accent text-accent-foreground px-7 py-4 rounded-lg font-semibold">Discuss your project</Link>
          </div>
        </section>
        <div className="container mx-auto px-4 py-16 max-w-5xl grid lg:grid-cols-[minmax(0,1fr)_16rem] gap-12">
          <article className="space-y-12">
            {page.sections.map(section => (
              <section key={section.heading}>
                <h2 className="text-3xl font-bold mb-5">{section.heading}</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  {section.paragraphs.map(paragraph => <p key={paragraph.slice(0, 50)}>{paragraph}</p>)}
                </div>
              </section>
            ))}
            <section>
              <h2 className="text-3xl font-bold mb-5">Common questions</h2>
              <div className="space-y-5">
                {page.faqs.map(faq => (
                  <div key={faq.question} className="border border-border rounded-lg p-5">
                    <h3 className="font-semibold text-lg">{faq.question}</h3>
                    <p className="mt-2 text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </article>
          <aside className="lg:sticky lg:top-6 self-start border border-border rounded-lg p-6">
            <h2 className="font-bold text-xl">Plan the next step</h2>
            <p className="text-muted-foreground mt-3">Share the address, project dimensions, photos, and any plans you have. We can discuss a scope and quote.</p>
            <Link href="/contact" className="block mt-5 text-primary font-semibold underline">Request a quote</Link>
            <h3 className="font-semibold mt-8">Related pages</h3>
            <ul className="mt-3 space-y-2">
              {page.related.map(link => <li key={link.href}><Link href={link.href} className="text-primary hover:underline">{link.label}</Link></li>)}
              <li><Link href={page.parent} className="text-primary hover:underline">All {parentLabel.toLowerCase()} services</Link></li>
            </ul>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  )
}
