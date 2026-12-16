import type { CommercialService, KeywordData, ResidentialService } from "@/lib/data/florida-data"
import { getKeywordData, getKeywordString } from "@/lib/data/keyword-helpers"
import { drawServiceKeywordContent, type SlotContext } from "@/lib/seo/pseo-engine"

function firstRichKeyword(service: CommercialService | ResidentialService): KeywordData | null {
  for (const kw of service.keywords) {
    const data = getKeywordData(kw)
    if (data?.painPoints?.length && data.benefits?.length) return data
  }
  return null
}

/** Pain points + benefits for the active keyword, with service-level and pooled fallbacks. */
export function resolveKeywordContent(
  keywordEntry: KeywordData | string | undefined,
  service: CommercialService | ResidentialService,
  ctx: SlotContext,
  seed: string,
): { painPoints: string[]; benefits: string[] } {
  const direct = keywordEntry ? getKeywordData(keywordEntry) : null
  if (direct?.painPoints?.length && direct.benefits?.length) {
    return { painPoints: direct.painPoints, benefits: direct.benefits }
  }

  const sibling = firstRichKeyword(service)
  if (sibling) {
    return {
      painPoints: sibling.painPoints.slice(0, 4),
      benefits: sibling.benefits.slice(0, 4),
    }
  }

  return drawServiceKeywordContent(ctx, seed)
}

export function keywordDisplayString(
  keywordEntry: KeywordData | string | undefined,
  fallback: string,
): string {
  if (!keywordEntry) return fallback
  return getKeywordString(keywordEntry)
}
