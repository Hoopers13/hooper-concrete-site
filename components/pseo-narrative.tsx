import type { SlotContext } from "@/lib/seo/pseo-engine"
import { buildNarrative } from "@/lib/seo/pseo-engine"

// no wrapper-div soup, no inline SVG, no per-paragraph decoration.
export function PseoNarrative({ ctx, seed }: { ctx: SlotContext; seed: string }) {
  const sections = buildNarrative(ctx, seed)
  return (
    <>
      {sections.map((section) => (
        <section key={section.type} className="prose prose-lg max-w-none">
          <h2 className="text-3xl font-bold mb-4">{section.heading}</h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
          <p className="text-muted-foreground">{section.transition}</p>
        </section>
      ))}
    </>
  )
}
