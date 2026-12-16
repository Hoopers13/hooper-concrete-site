import Link from "next/link"
import type { PriorityArticle } from "@/lib/content/priority-articles"

const RELATED = [
  { href: "/commercial-concrete", label: "Commercial concrete" },
  { href: "/residential-concrete", label: "Residential concrete" },
  { href: "/concrete-contractor-tampa", label: "Tampa concrete contractor" },
  { href: "/commercial-locations/tilt-up-concrete-construction", label: "Tilt-up construction" },
  { href: "/commercial-locations/commercial-cement-flooring", label: "Commercial flooring" },
  { href: "/commercial-locations/commercial-concrete-leveling", label: "Concrete leveling" },
  { href: "/commercial-locations/commercial-concrete-repair", label: "Concrete repair" },
  { href: "/commercial-locations/warehouse-concrete-floor", label: "Warehouse floors" },
]

export function PriorityArticleView({
  article,
  currentPath,
}: {
  article: PriorityArticle
  currentPath: string
}) {
  return (
    <article className="max-w-3xl space-y-10">
      {article.sections.map((section) => (
        <section key={section.heading}>
          <h2 className="text-3xl font-bold mb-4">{section.heading}</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </section>
      ))}
      <section>
        <h2 className="text-3xl font-bold mb-4">Questions we answer before we pour</h2>
        <div className="space-y-4">
          {article.faqs.map((faq) => (
            <details key={faq.question} className="border border-border rounded-lg p-5">
              <summary className="cursor-pointer font-semibold">{faq.question}</summary>
              <p className="mt-3 text-muted-foreground leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-3">Related services</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {RELATED.filter((item) => item.href !== currentPath).map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-primary hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className="text-primary hover:underline">
              Request a quote
            </Link>
          </li>
        </ul>
      </section>
    </article>
  )
}
