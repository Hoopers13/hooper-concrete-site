import { KeywordData } from './florida-data'
import { KEYWORD_CONTENT } from './keyword-content'

export function getKeywordString(keyword: KeywordData | string): string {
  return typeof keyword === 'string' ? keyword : keyword.keyword
}

export function getKeywordData(keyword: KeywordData | string): KeywordData | null {
  if (typeof keyword !== 'string') {
    if (keyword.painPoints?.length && keyword.benefits?.length) return keyword
    const extra = KEYWORD_CONTENT[keyword.keyword.toLowerCase()]
    if (!extra) return keyword
    return { ...keyword, ...extra }
  }
  const extra = KEYWORD_CONTENT[keyword.toLowerCase()]
  if (!extra) return null
  return { keyword, ...extra }
}
