import type { Publication } from '../data/types'

/**
 * APA 7th edition 인용문 생성기 (일반 텍스트).
 *
 * 복사해서 워드/한글에 붙여넣는 용도라 이탤릭(학술지명·권)은 표시하지 못한다.
 * 붙여넣은 뒤 학술지명과 권 번호를 이탤릭으로 바꿔 주세요(상세 화면에 안내 문구가 있음).
 * 저자 규칙(APA 7): 1~20명은 전원 표기, 21명 이상은 앞 19명 + 줄임표 + 마지막 저자.
 */

/** "Hong, Gil-Dong" → "Hong, G.-D." 쉼표가 없으면(한글 이름·단체 저자) 그대로 둔다. */
export function formatAuthorName(raw: string): string {
  const name = raw.trim()
  const commaIndex = name.indexOf(',')
  if (commaIndex === -1) return name

  const family = name.slice(0, commaIndex).trim()
  const given = name.slice(commaIndex + 1).trim()
  if (!given) return family

  const initials = given
    .split(/\s+/)
    .map((part) =>
      part
        .split('-')
        .filter(Boolean)
        .map((piece) => `${piece.charAt(0).toUpperCase()}.`)
        .join('-'),
    )
    .join(' ')
  return `${family}, ${initials}`
}

export function formatAuthors(authors: string[]): string {
  const names = authors.map(formatAuthorName)
  if (names.length === 0) return ''
  if (names.length === 1) return names[0] as string
  if (names.length === 2) return `${names[0]}, & ${names[1]}`
  if (names.length <= 20) {
    return `${names.slice(0, -1).join(', ')}, & ${names[names.length - 1]}`
  }
  // 21명 이상: 19명, ... 마지막 저자
  return `${names.slice(0, 19).join(', ')}, ... ${names[names.length - 1]}`
}

/** 문장 끝에 마침표가 이미 있으면 중복해서 붙이지 않는다. */
function endWithPeriod(text: string): string {
  return /[.?!]$/.test(text) ? text : `${text}.`
}

/** 하이픈으로 쓴 쪽수 범위를 APA 표기(en dash)로 바꾼다. */
function formatPages(pages: string): string {
  return pages.replace(/\s*-\s*/g, '–')
}

/** DOI가 "10.xxxx/..." 형태든 URL 형태든 https://doi.org/ 링크로 통일한다. */
export function doiToUrl(doi: string): string {
  const trimmed = doi.trim()
  if (!trimmed) return ''
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://doi.org/${trimmed}`
}

export function formatApaCitation(pub: Publication): string {
  const authors = formatAuthors(pub.authors)
  const head = `${authors ? `${endWithPeriod(authors)} ` : ''}(${pub.year}).`
  const title = endWithPeriod(pub.title)

  let source: string
  if (pub.type === 'book') {
    // 저서: 제목 뒤에 출판사
    source = pub.venue ? endWithPeriod(pub.venue) : ''
  } else if (pub.type === 'conference') {
    const pages = pub.pages ? ` (pp. ${formatPages(pub.pages)})` : ''
    source = pub.venue ? `In ${pub.venue}${pages}.` : ''
  } else {
    // 학술지: 학술지명, 권(호), 쪽수.
    let s = pub.venue
    if (pub.volume) s += `, ${pub.volume}`
    if (pub.issue) s += `(${pub.issue})`
    if (pub.pages) s += `, ${formatPages(pub.pages)}`
    source = s ? endWithPeriod(s) : ''
  }

  const link = pub.doi ? doiToUrl(pub.doi) : (pub.url ?? '')
  return [head, title, source, link].filter(Boolean).join(' ')
}
