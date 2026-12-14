import type { Publication } from '../data/types'

/** 논문 페이지의 분류 탭. 마지막 "진행 중인 프로젝트" 탭은 프로젝트 페이지로 연결된다. */
export const PUB_CATEGORIES = ['ssci', 'scopus', 'kci', 'thesis'] as const
export type PubCategory = (typeof PUB_CATEGORIES)[number]

export const DEFAULT_PUB_CATEGORY: PubCategory = 'ssci'

export function parsePubCategory(value: string | null): PubCategory {
  return (PUB_CATEGORIES as readonly string[]).includes(value ?? '')
    ? (value as PubCategory)
    : DEFAULT_PUB_CATEGORY
}

/**
 * 한 편이 하나의 탭에만 나오도록 우선순위를 둔다.
 * 학위논문·저서 → SSCI/SCIE → SCOPUS(SSCI·SCIE 제외) → KCI
 */
export function matchesCategory(pub: Publication, cat: PubCategory): boolean {
  const isThesisOrBook = pub.type === 'thesis' || pub.type === 'book'
  const isSci = pub.indexing.includes('SSCI') || pub.indexing.includes('SCI')
  switch (cat) {
    case 'thesis':
      return isThesisOrBook
    case 'ssci':
      return !isThesisOrBook && isSci
    case 'scopus':
      return !isThesisOrBook && !isSci && pub.indexing.includes('SCOPUS')
    case 'kci':
      return !isThesisOrBook && !isSci && pub.indexing.includes('KCI')
  }
}
