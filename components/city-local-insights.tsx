import { fillOptionalParagraph, seededDraw, type SlotContext } from "@/lib/seo/pseo-engine"

const insightBullets: string[] = [
  "{city} sits in {county} within Florida's {region} region — local codes and inspectors shape every {keyword} schedule.",
  "{metro, The {metro} metro keeps {city} active with mixed-use and industrial projects that need concrete built to regional soil conditions.}",
  "Roughly {population} people call {city} home — a market where {audience} invest in durable {keyword} that holds up to {state} heat, humidity, and storm runoff.",
  "{medianIncome, The area's median household income of {medianIncome} reflects a community that values long-term property improvements, including quality concrete work.}",
  "{majorIndustries, Local employers in {majorIndustries} depend on reliable commercial pads, access drives, and structural concrete — work {company} delivers across {city}.}",
  "{primaryIndustry, {primaryIndustry} facilities and offices in {city} routinely need {keyword} rated for heavy use and strict inspection schedules.}",
  "{universities, Campuses such as {universities} and nearby institutions create steady demand for sidewalks, parking, and structural concrete in {city}.}",
  "{landmarksList, From corridors near {landmarksList} to neighborhood streets across {city}, site access and staging vary block by block — we plan each {keyword} pour accordingly.}",
  "{company} pulls permits and coordinates inspections with {county} officials {audience} in {city} already work with on other trades.",
]

export function CityLocalInsights({ ctx, seed }: { ctx: SlotContext; seed: string }) {
  const drawn = seededDraw(insightBullets, 5, seed + ":local-insights")
  const bullets = drawn
    .map((t) => fillOptionalParagraph(t, ctx))
    .filter((b): b is string => Boolean(b))
    .slice(0, 4)

  if (bullets.length === 0) return null

  return (
    <section className="bg-muted/30 border border-border rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        {ctx.city}, {ctx.state}: Local context for {ctx.keywordCap}
      </h2>
      <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
        {bullets.map((text, i) => (
          <li key={i} className="leading-relaxed">
            {text}
          </li>
        ))}
      </ul>
    </section>
  )
}
