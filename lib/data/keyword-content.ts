import type { KeywordData } from "./florida-data"
import { keywordCopy } from "../seo/keyword-copy"
import commercial from "./keyword-facts.json"
import foundations from "./keyword-facts-foundations.json"
import flatwork from "./keyword-facts-flatwork.json"
import prep from "./keyword-facts-prep.json"
import residential from "./keyword-facts-residential.json"

type FactMap = Record<string, string[]>

const FACTS: FactMap = {
  ...commercial,
  ...foundations,
  ...flatwork,
  ...prep,
  ...residential,
}

export const KEYWORD_CONTENT: Record<string, Pick<KeywordData, "painPoints" | "benefits">> =
  Object.fromEntries(
    Object.entries(FACTS).map(([keyword, notes]) => {
      if (notes.length !== 4) {
        throw new Error(`Expected four facts for ${keyword}`)
      }
      return [keyword.toLowerCase(), keywordCopy(keyword, notes as [string, string, string, string])]
    }),
  )
