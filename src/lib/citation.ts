import type { Publication } from '../data/types'
import { doiToUrl, formatApaCitation, formatAuthorName } from './apa'

/**
 * APA 외 인용 형식(Vancouver, Harvard)과 문헌관리 프로그램용 내보내기(RIS, BibTeX).
 *
 * - Vancouver: 보건·의학 계열 저널(NLM/ICMJE 스타일). 학술지 약어 정보가 없어 전체 이름을 쓴다.
 * - Harvard: "Cite Them Right" 방식(저자 4명 이상이면 "첫 저자 et al.").
 * - RIS: EndNote·Mendeley·Zotero 등에서 가져오기(Import)로 열 수 있다.
 * - BibTeX: LaTeX 및 Zotero·Overleaf 등에서 쓴다.
 * 저자가 쉼표 없는 이름(한글·단체)이면 그대로 둔다.
 */

export const CITATION_STYLES = ['apa', 'vancouver', 'harvard', 'ris', 'bibtex'] as const
export type CitationStyle = (typeof CITATION_STYLES)[number]

export const CITATION_STYLE_LABELS: Record<CitationStyle, string> = {
  apa: 'APA 7',
  vancouver: 'Vancouver',
  harvard: 'Harvard',
  ris: 'RIS',
  bibtex: 'BibTeX',
}

function splitName(raw: string): { family: string; given: string } {
  const name = raw.trim()
  const i = name.indexOf(',')
  if (i === -1) return { family: name, given: '' }
  return { family: name.slice(0, i).trim(), given: name.slice(i + 1).trim() }
}

function endWithPeriod(text: string): string {
  return /[.?!]$/.test(text) ? text : `${text}.`
}

function stripPeriod(text: string): string {
  return text.replace(/\.$/, '')
}

function pagesWithDash(pages: string, dash: string): string {
  return pages.replace(/\s*-\s*/g, dash)
}

function rawDoi(doi: string): string {
  return doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//i, '')
}

function singleLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

// ---------------------------------------------------------------- Vancouver

/** "Hong, Gil-Dong" → "Hong GD" (마침표·하이픈 없이 이니셜만) */
function vancouverName(raw: string): string {
  const { family, given } = splitName(raw)
  if (!given) return family
  const initials = given
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase())
    .join('')
  return `${family} ${initials}`
}

export function formatVancouverCitation(pub: Publication): string {
  // 저자 6명 이하는 전원, 7명 이상은 앞 6명 + et al.
  const names = pub.authors.map(vancouverName)
  const authors = names.length > 6 ? `${names.slice(0, 6).join(', ')}, et al` : names.join(', ')
  const head = authors ? `${endWithPeriod(authors)} ` : ''
  const title = endWithPeriod(pub.title)
  const doi = pub.doi ? ` doi:${rawDoi(pub.doi)}` : pub.url ? ` Available from: ${pub.url}` : ''

  let rest: string
  if (pub.type === 'book') {
    rest = `${pub.venue ? `${pub.venue}; ` : ''}${pub.year}.`
  } else if (pub.type === 'thesis') {
    rest = `[thesis]. ${pub.venue ? `${pub.venue}; ` : ''}${pub.year}.`
    return `${head}${stripPeriod(title)} ${rest}${doi}`.trim()
  } else if (pub.type === 'conference') {
    const pages = pub.pages ? ` p. ${pagesWithDash(pub.pages, '-')}.` : ''
    rest = `In: ${pub.venue}; ${pub.year}.${pages}`
  } else {
    let s = `${pub.venue ? `${endWithPeriod(pub.venue)} ` : ''}${pub.year}`
    if (pub.volume) s += `;${pub.volume}`
    if (pub.issue) s += `(${pub.issue})`
    if (pub.pages) s += `:${pagesWithDash(pub.pages, '-')}`
    rest = `${s}.`
  }
  return `${head}${title} ${rest}${doi}`.trim()
}

// ------------------------------------------------------------------ Harvard

function harvardAuthors(authors: string[]): string {
  const names = authors.map(formatAuthorName)
  if (names.length === 0) return ''
  if (names.length === 1) return names[0] as string
  if (names.length <= 3) return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  return `${names[0]} et al.`
}

export function formatHarvardCitation(pub: Publication): string {
  const authors = harvardAuthors(pub.authors)
  const head = `${authors ? `${authors} ` : ''}(${pub.year})`
  const doi = pub.doi ? ` doi: ${rawDoi(pub.doi)}.` : pub.url ? ` Available at: ${pub.url}.` : ''

  if (pub.type === 'book') {
    return `${head} ${endWithPeriod(pub.title)}${pub.venue ? ` ${endWithPeriod(pub.venue)}` : ''}${doi}`
  }
  if (pub.type === 'thesis') {
    return `${head} ${endWithPeriod(pub.title)} [Thesis].${pub.venue ? ` ${endWithPeriod(pub.venue)}` : ''}${doi}`
  }
  if (pub.type === 'conference') {
    const pages = pub.pages ? `, pp. ${pagesWithDash(pub.pages, '–')}` : ''
    return `${head} '${stripPeriod(pub.title)}', ${pub.venue}${pages}.${doi}`
  }
  let s = `${head} '${stripPeriod(pub.title)}', ${pub.venue}`
  if (pub.volume) s += `, ${pub.volume}`
  if (pub.issue) s += `(${pub.issue})`
  if (pub.pages) s += `, pp. ${pagesWithDash(pub.pages, '–')}`
  return `${s}.${doi}`
}

// ---------------------------------------------------------------------- RIS

const RIS_TYPES: Record<Publication['type'], string> = {
  journal: 'JOUR',
  conference: 'CONF',
  book: 'BOOK',
  thesis: 'THES',
}

export function formatRis(pub: Publication): string {
  const lines: string[] = [`TY  - ${RIS_TYPES[pub.type]}`]
  for (const a of pub.authors) lines.push(`AU  - ${a.trim()}`)
  lines.push(`TI  - ${singleLine(pub.title)}`)
  if (pub.venue) {
    lines.push(
      `${pub.type === 'journal' ? 'JO' : pub.type === 'conference' ? 'T2' : 'PB'}  - ${pub.venue}`,
    )
  }
  lines.push(`PY  - ${pub.year}`)
  if (pub.volume) lines.push(`VL  - ${pub.volume}`)
  if (pub.issue) lines.push(`IS  - ${pub.issue}`)
  if (pub.pages) {
    const [start, end] = pub.pages.split(/\s*-\s*/)
    if (start) lines.push(`SP  - ${start}`)
    if (end) lines.push(`EP  - ${end}`)
  }
  if (pub.doi) lines.push(`DO  - ${rawDoi(pub.doi)}`)
  const url = pub.doi ? doiToUrl(pub.doi) : pub.url
  if (url) lines.push(`UR  - ${url}`)
  if (pub.abstract) lines.push(`AB  - ${singleLine(pub.abstract)}`)
  for (const k of pub.keywords) lines.push(`KW  - ${k}`)
  lines.push('ER  - ')
  return lines.join('\n')
}

// ------------------------------------------------------------------- BibTeX

/** BibTeX에서 특별한 의미를 갖는 문자를 이스케이프한다. */
function bibEscape(text: string): string {
  return singleLine(text).replace(/([&%$#_])/g, '\\$1')
}

function bibKey(pub: Publication): string {
  const first = splitName(pub.authors[0] ?? '').family
  const asciiFamily = first
    .normalize('NFD')
    .replace(/[^A-Za-z]/g, '')
    .toLowerCase()
  const word = (pub.title.match(/[A-Za-z]{4,}/)?.[0] ?? '').toLowerCase()
  const base = asciiFamily || pub.id.replace(/[^A-Za-z0-9]/g, '')
  return `${base}${pub.year}${word}`
}

function bibAuthor(raw: string): string {
  const { family, given } = splitName(raw)
  // 쉼표 없는 이름(한글·단체)은 중괄호로 감싸 BibTeX가 이름을 쪼개지 않게 한다.
  return given ? bibEscape(`${family}, ${given}`) : `{${bibEscape(family)}}`
}

export function formatBibtex(pub: Publication): string {
  let entryType: string
  let venueField: string | null = null
  switch (pub.type) {
    case 'journal':
      entryType = 'article'
      venueField = 'journal'
      break
    case 'conference':
      entryType = 'inproceedings'
      venueField = 'booktitle'
      break
    case 'book':
      entryType = 'book'
      venueField = 'publisher'
      break
    case 'thesis':
      entryType = /박사|ph\.?\s?d|doctoral/i.test(pub.venue) ? 'phdthesis' : 'mastersthesis'
      venueField = 'school'
      break
  }

  const fields: [string, string][] = []
  if (pub.authors.length) fields.push(['author', pub.authors.map(bibAuthor).join(' and ')])
  fields.push(['title', `{${bibEscape(pub.title)}}`])
  if (pub.venue && venueField) fields.push([venueField, bibEscape(pub.venue)])
  fields.push(['year', String(pub.year)])
  if (pub.volume) fields.push(['volume', pub.volume])
  if (pub.issue) fields.push(['number', pub.issue])
  if (pub.pages) fields.push(['pages', pagesWithDash(pub.pages, '--')])
  if (pub.doi) fields.push(['doi', rawDoi(pub.doi)])
  else if (pub.url) fields.push(['url', pub.url])
  if (pub.keywords.length) fields.push(['keywords', bibEscape(pub.keywords.join(', '))])

  const body = fields.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')
  return `@${entryType}{${bibKey(pub)},\n${body}\n}`
}

// -------------------------------------------------------------------- 공통

export function formatCitation(pub: Publication, style: CitationStyle): string {
  switch (style) {
    case 'apa':
      return formatApaCitation(pub)
    case 'vancouver':
      return formatVancouverCitation(pub)
    case 'harvard':
      return formatHarvardCitation(pub)
    case 'ris':
      return formatRis(pub)
    case 'bibtex':
      return formatBibtex(pub)
  }
}

// ------------------------------------------------- KCI 논문의 한국어/영어판

export type CitationLang = 'ko' | 'en'

/** KCI 등재(후보) 학술지 논문인지. 이런 논문은 한국어판·영어판 인용을 고를 수 있다. */
export function isKciPublication(pub: Publication): boolean {
  return pub.indexing.includes('KCI') && pub.type === 'journal'
}

/**
 * 인용에 쓸 한국어판·영어판 논문 정보를 돌려준다.
 * 화면 언어와 상관없이 같은 결과가 나온다(영어 화면이면 localizePublication이 원문을 i18n.ko에 보관해 둔다).
 */
export function citationVersions(pub: Publication): Record<CitationLang, Publication> {
  return {
    ko: { ...pub, ...pub.i18n?.ko },
    en: { ...pub, ...pub.i18n?.en },
  }
}

/** 한국어판과 영어판의 인용이 실제로 다른 KCI 논문인지(같으면 언어 선택이 필요 없다). */
export function hasDistinctCitationLanguages(pub: Publication): boolean {
  if (!isKciPublication(pub)) return false
  const v = citationVersions(pub)
  return formatApaCitation(v.ko) !== formatApaCitation(v.en)
}
