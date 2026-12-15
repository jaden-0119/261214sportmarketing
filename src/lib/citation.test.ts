import { describe, expect, it } from 'vitest'
import type { Publication } from '../data/types'
import { localizePublication } from './localize'
import {
  citationVersions,
  formatBibtex,
  formatCitation,
  formatHarvardCitation,
  formatRis,
  formatVancouverCitation,
  hasDistinctCitationLanguages,
  isKciPublication,
} from './citation'

const journal: Publication = {
  id: 'pub-t',
  title: 'Fan engagement & loyalty',
  authors: ['Hong, Gil-Dong', 'Kim, Min Soo'],
  year: 2024,
  venue: 'Journal of Sport Marketing',
  volume: '12',
  issue: '3',
  pages: '45-62',
  doi: '10.1234/example',
  abstract: 'Line one.\n   Line two.',
  keywords: ['fan', 'loyalty'],
  type: 'journal',
  indexing: [],
  featured: false,
  createdAt: '',
  updatedAt: '',
}

const korean: Publication = {
  ...journal,
  id: 'pub-09',
  title: '골프공 구매 요인',
  authors: ['정권혁', '유지웅'],
  venue: '대한스포츠융합학회지',
  doi: '',
  url: 'https://example.org/x',
}

describe('formatVancouverCitation', () => {
  it('저자 이니셜·권호·쪽수·DOI를 Vancouver 형식으로 만든다', () => {
    expect(formatVancouverCitation(journal)).toBe(
      'Hong GD, Kim MS. Fan engagement & loyalty. Journal of Sport Marketing. 2024;12(3):45-62. doi:10.1234/example',
    )
  })
  it('저자가 7명 이상이면 6명 뒤에 et al을 쓴다', () => {
    const many = { ...journal, authors: Array.from({ length: 8 }, (_, i) => `A${i}, B`) }
    expect(formatVancouverCitation(many)).toContain('A5 B, et al.')
  })
  it('한글 저자는 그대로 두고, DOI가 없으면 URL을 쓴다', () => {
    const text = formatVancouverCitation(korean)
    expect(text.startsWith('정권혁, 유지웅.')).toBe(true)
    expect(text).toContain('Available from: https://example.org/x')
  })
})

describe('formatHarvardCitation', () => {
  it('저자 2명은 and로 잇고 제목은 작은따옴표로 감싼다', () => {
    expect(formatHarvardCitation(journal)).toBe(
      "Hong, G.-D. and Kim, M. S. (2024) 'Fan engagement & loyalty', Journal of Sport Marketing, 12(3), pp. 45–62. doi: 10.1234/example.",
    )
  })
  it('저자 4명 이상은 et al.을 쓴다', () => {
    const many = { ...journal, authors: ['A, B', 'C, D', 'E, F', 'G, H'] }
    expect(formatHarvardCitation(many)).toMatch(/^A, B\. et al\. \(2024\)/)
  })
})

describe('formatRis', () => {
  it('RIS 태그를 만들고 ER로 끝낸다', () => {
    const ris = formatRis(journal).split('\n')
    expect(ris[0]).toBe('TY  - JOUR')
    expect(ris).toContain('AU  - Hong, Gil-Dong')
    expect(ris).toContain('JO  - Journal of Sport Marketing')
    expect(ris).toContain('SP  - 45')
    expect(ris).toContain('EP  - 62')
    expect(ris).toContain('DO  - 10.1234/example')
    expect(ris).toContain('AB  - Line one. Line two.')
    expect(ris).toContain('KW  - loyalty')
    expect(ris[ris.length - 1]).toBe('ER  - ')
  })
  it('저서는 BOOK, 학위논문은 THES', () => {
    expect(formatRis({ ...journal, type: 'book' })).toContain('TY  - BOOK')
    expect(formatRis({ ...journal, type: 'thesis' })).toContain('TY  - THES')
  })
})

describe('formatBibtex', () => {
  it('article 항목과 키·필드를 만든다', () => {
    const bib = formatBibtex(journal)
    expect(bib.startsWith('@article{hong2024engagement,')).toBe(true)
    expect(bib).toContain('author = {Hong, Gil-Dong and Kim, Min Soo}')
    expect(bib).toContain('title = {{Fan engagement \\& loyalty}}')
    expect(bib).toContain('pages = {45--62}')
    expect(bib).toContain('doi = {10.1234/example}')
    expect(bib.endsWith('\n}')).toBe(true)
  })
  it('한글 저자는 중괄호로 감싸고 키는 id로 만든다', () => {
    const bib = formatBibtex(korean)
    expect(bib).toContain('author = {{정권혁} and {유지웅}}')
    expect(bib.startsWith('@article{pub092024,')).toBe(true)
    expect(bib).toContain('url = {https://example.org/x}')
  })
  it('학위논문은 석사·박사에 따라 항목 형식이 다르다', () => {
    expect(
      formatBibtex({ ...journal, type: 'thesis', venue: '경희대학교 석사학위논문' }),
    ).toContain('@mastersthesis{')
    expect(
      formatBibtex({ ...journal, type: 'thesis', venue: '경희대학교 박사학위논문' }),
    ).toContain('@phdthesis{')
  })
})

describe('formatCitation', () => {
  it('스타일에 맞는 포맷터를 고른다', () => {
    expect(formatCitation(journal, 'ris')).toBe(formatRis(journal))
    expect(formatCitation(journal, 'bibtex')).toBe(formatBibtex(journal))
    expect(formatCitation(journal, 'apa')).toContain('(2024).')
  })
})

describe('KCI 논문의 한국어/영어판', () => {
  const kci: Publication = {
    ...journal,
    id: 'pub-k',
    title: '태권도장 서비스스케이프 연구',
    authors: ['정권혁', '전익기'],
    venue: '한국체육과학회지',
    indexing: ['KCI'],
    i18n: {
      en: {
        title: 'A study on servicescape of Taekwondo gyms',
        authors: ['Jeong, Kwon-Hyuk', 'Jeon, Ik-Ki'],
        venue: 'Korean Journal of Sports Science',
      },
    },
  }

  it('KCI 학술지 논문만 해당하고, 한·영 정보가 다를 때만 언어 선택이 필요하다', () => {
    expect(isKciPublication(kci)).toBe(true)
    expect(hasDistinctCitationLanguages(kci)).toBe(true)
    expect(isKciPublication({ ...kci, indexing: ['SSCI'] })).toBe(false)
    expect(hasDistinctCitationLanguages({ ...kci, i18n: undefined })).toBe(false)
  })

  it('한국어판은 원문, 영어판은 영문 제목·저자·학술지로 인용한다', () => {
    const v = citationVersions(kci)
    expect(formatCitation(v.ko, 'apa')).toContain('정권혁, & 전익기.')
    expect(formatCitation(v.ko, 'apa')).toContain('한국체육과학회지')
    expect(formatCitation(v.en, 'apa')).toContain('Jeong, K.-H., & Jeon, I.-K.')
    expect(formatCitation(v.en, 'apa')).toContain('Korean Journal of Sports Science')
    expect(formatCitation(v.en, 'bibtex')).toContain('journal = {Korean Journal of Sports Science}')
  })

  it('영어 화면으로 바뀐 논문에서도 한국어판을 되살릴 수 있다', () => {
    const localized = localizePublication(kci, 'en')
    expect(localized.title).toBe('A study on servicescape of Taekwondo gyms')
    const v = citationVersions(localized)
    expect(v.ko.title).toBe('태권도장 서비스스케이프 연구')
    expect(v.ko.authors).toEqual(['정권혁', '전익기'])
    expect(v.en.title).toBe('A study on servicescape of Taekwondo gyms')
    // 다시 적용해도 원문 보관본이 덮어써지지 않는다
    expect(citationVersions(localizePublication(localized, 'en')).ko.title).toBe(
      '태권도장 서비스스케이프 연구',
    )
  })
})
