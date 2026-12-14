import { describe, expect, it } from 'vitest'
import type { Publication } from '../data/types'
import { formatApaCitation, formatAuthorName, formatAuthors } from './apa'

const base: Publication = {
  id: 't',
  title: 'Fan engagement and loyalty',
  authors: ['Hong, Gil-Dong'],
  year: 2024,
  venue: 'Journal of Sport Marketing',
  volume: '12',
  issue: '3',
  pages: '45-62',
  doi: '10.1234/example',
  abstract: '',
  keywords: [],
  type: 'journal',
  indexing: [],
  featured: false,
  createdAt: '',
  updatedAt: '',
}

describe('formatAuthorName', () => {
  it('이름을 이니셜로 바꾸고 하이픈 이름을 유지한다', () => {
    expect(formatAuthorName('Hong, Gil-Dong')).toBe('Hong, G.-D.')
    expect(formatAuthorName('Kim, Min Soo')).toBe('Kim, M. S.')
  })
  it('쉼표가 없으면 그대로 둔다(한글·단체 저자)', () => {
    expect(formatAuthorName('홍길동')).toBe('홍길동')
  })
})

describe('formatAuthors (APA 7)', () => {
  it('1명', () => {
    expect(formatAuthors(['Kim, A'])).toBe('Kim, A.')
  })
  it('2명은 & 로 연결한다', () => {
    expect(formatAuthors(['Kim, A', 'Lee, B'])).toBe('Kim, A., & Lee, B.')
  })
  it('3~20명은 마지막 앞에 & 를 붙인다', () => {
    expect(formatAuthors(['Kim, A', 'Lee, B', 'Park, C'])).toBe('Kim, A., Lee, B., & Park, C.')
    const twenty = Array.from({ length: 20 }, (_, i) => `Name${i}, X`)
    expect(formatAuthors(twenty).endsWith('& Name19, X.')).toBe(true)
  })
  it('21명 이상은 19명 + 줄임표 + 마지막 저자', () => {
    const many = Array.from({ length: 22 }, (_, i) => `Name${i}, X`)
    const result = formatAuthors(many)
    expect(result).toContain('Name18, X., ... Name21, X.')
    expect(result).not.toContain('Name19')
  })
})

describe('formatApaCitation', () => {
  it('DOI가 있으면 https://doi.org 링크를 붙인다', () => {
    expect(formatApaCitation(base)).toBe(
      'Hong, G.-D. (2024). Fan engagement and loyalty. Journal of Sport Marketing, 12(3), 45–62. https://doi.org/10.1234/example',
    )
  })
  it('DOI가 없으면 링크 없이 끝난다', () => {
    const text = formatApaCitation({ ...base, doi: '' })
    expect(text.endsWith('45–62.')).toBe(true)
    expect(text).not.toContain('doi.org')
  })
  it('제목이 물음표로 끝나면 마침표를 중복하지 않는다', () => {
    expect(formatApaCitation({ ...base, title: 'Why fans stay?' })).toContain(
      'Why fans stay? Journal',
    )
  })
})
