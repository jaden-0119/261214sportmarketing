// 새 논문 후보 찾기 (매월 1일 GitHub Actions가 실행, 직접 실행도 가능)
//
//   node scripts/sync-publications.mjs [--out 결과.md]
//
// ORCID와 OpenAlex(Crossref 보강)에서 내 논문을 조회해, 사이트 목록(publications.ts)에
// 아직 없는 DOI·제목만 골라 "붙여 넣기용 코드"가 담긴 보고서를 만듭니다.
// 사이트 파일은 절대 수정하지 않습니다(색인·한글 제목 등은 사람이 확인해야 하므로).
// 새 논문이 없으면 보고서 파일을 만들지 않습니다.
import { readFileSync, writeFileSync } from 'node:fs'

const ORCID = '0009-0009-8559-2191'
// OpenAlex에 같은 사람이 여러 프로필로 나뉘어 있어 함께 조회한다.
const OPENALEX_AUTHOR_IDS = ['A5166953720', 'A5092826410']
const IGNORE_FILE = new URL('./publication-ignore.json', import.meta.url)
const SEED_FILE = new URL('../src/data/local/seed/publications.ts', import.meta.url)
const UA = 'portfolio-publication-sync/1.0 (academic portfolio; personal use)'

const outIdx = process.argv.indexOf('--out')
const outFile = outIdx > -1 ? process.argv[outIdx + 1] : undefined

const normDoi = (d) =>
  (d ?? '')
    .toLowerCase()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//, '')
    .trim()
const normTitle = (t) =>
  (t ?? '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '')

async function getJson(url, headers = {}) {
  for (let i = 0; i < 3; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA, ...headers } })
    if (res.ok) return res.json()
    if (res.status === 404) return null
    await new Promise((r) => setTimeout(r, 1500 * (i + 1)))
  }
  throw new Error(`요청 실패: ${url}`)
}

/** 사이트에 이미 있는 DOI·제목, 가장 큰 id 번호를 읽는다. */
function readExisting() {
  const src = readFileSync(SEED_FILE, 'utf8')
  const dois = new Set([...src.matchAll(/doi:\s*'([^']+)'/g)].map((m) => normDoi(m[1])))
  const titles = new Set(
    [...src.matchAll(/title:\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => normTitle(m[1])),
  )
  // 무시 목록(publication-ignore.json)도 "이미 있는 논문"으로 취급한다.
  const ignore = JSON.parse(readFileSync(IGNORE_FILE, 'utf8'))
  for (const d of ignore.dois ?? []) dois.add(normDoi(d))
  for (const t of ignore.titles ?? []) titles.add(normTitle(t))
  const ids = [...src.matchAll(/id:\s*'pub-(\d+)'/g)].map((m) => Number(m[1]))
  return { dois, titles, maxId: Math.max(0, ...ids) }
}

async function fromOrcid() {
  const data = await getJson(`https://pub.orcid.org/v3.0/${ORCID}/works`, {
    Accept: 'application/json',
  })
  const out = []
  for (const g of data?.group ?? []) {
    const w = g['work-summary']?.[0]
    const doi = (g['external-ids']?.['external-id'] ?? []).find(
      (e) => e['external-id-type'] === 'doi',
    )?.['external-id-value']
    out.push({ doi: normDoi(doi), title: w?.title?.title?.value ?? '', source: 'ORCID' })
  }
  return out
}

async function fromOpenAlex() {
  const filters = [
    `author.orcid:https://orcid.org/${ORCID}`,
    ...OPENALEX_AUTHOR_IDS.map((id) => `author.id:${id}`),
  ]
  const out = []
  for (const f of filters) {
    const data = await getJson(
      `https://api.openalex.org/works?filter=${encodeURIComponent(f)}&per-page=200&select=doi,title,publication_year,authorships,biblio,primary_location`,
    )
    for (const w of data?.results ?? []) {
      out.push({
        doi: normDoi(w.doi),
        title: w.title ?? '',
        year: w.publication_year,
        authors: (w.authorships ?? []).map((a) => a.author?.display_name).filter(Boolean),
        venue: w.primary_location?.source?.display_name ?? '',
        volume: w.biblio?.volume ?? '',
        issue: w.biblio?.issue ?? '',
        pages:
          w.biblio?.first_page && w.biblio?.last_page
            ? `${w.biblio.first_page}-${w.biblio.last_page}`
            : (w.biblio?.first_page ?? ''),
        source: 'OpenAlex',
      })
    }
  }
  return out
}

/** Crossref 등록 정보로 저자·권호·쪽수를 보강한다(없으면 OpenAlex 값 유지). */
async function enrich(c) {
  if (!c.doi) return c
  const data = await getJson(`https://api.crossref.org/works/${encodeURIComponent(c.doi)}`)
  const m = data?.message
  if (!m) return c
  const authors = (m.author ?? [])
    .map((a) => (a.family ? `${a.family}, ${a.given ?? ''}`.trim().replace(/,$/, '') : a.name))
    .filter(Boolean)
  const year = m.issued?.['date-parts']?.[0]?.[0]
  return {
    ...c,
    title: (m.title?.[0] ?? c.title).replace(/<[^>]+>/g, ''),
    authors: authors.length ? authors : c.authors,
    year: year ?? c.year,
    venue: m['container-title']?.[0] ?? c.venue,
    volume: m.volume ?? c.volume,
    issue: m.issue ?? c.issue,
    pages: m.page ?? m['article-number'] ?? c.pages,
  }
}

const q = (s) =>
  `'${String(s ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")}'`

function toSnippet(c, id) {
  const lines = [
    '  {',
    `    id: 'pub-${String(id).padStart(2, '0')}',`,
    `    title: ${q(c.title)},`,
    `    authors: [${(c.authors ?? []).map(q).join(', ')}],`,
    `    year: ${c.year ?? new Date().getFullYear()},`,
    `    venue: ${q(c.venue)},`,
  ]
  if (c.volume) lines.push(`    volume: ${q(c.volume)},`)
  if (c.issue) lines.push(`    issue: ${q(c.issue)},`)
  if (c.pages) lines.push(`    pages: ${q(c.pages)},`)
  lines.push(
    `    doi: ${q(c.doi)},`,
    `    abstract: '',`,
    `    keywords: [],`,
    `    type: 'journal',`,
    `    indexing: [], // TODO 확인 필요: 'SSCI' | 'SCI' | 'SCOPUS' | 'KCI' (비워 두면 논문 탭에 나오지 않습니다)`,
    `    featured: false,`,
    `    createdAt: stamp,`,
    `    updatedAt: stamp,`,
    '  },',
  )
  return lines.join('\n')
}

async function main() {
  const existing = readExisting()
  const found = [...(await fromOrcid()), ...(await fromOpenAlex())]

  const seen = new Set()
  const fresh = []
  for (const c of found) {
    const key = c.doi || normTitle(c.title)
    if (!key || seen.has(key)) continue
    seen.add(key)
    const known =
      (c.doi && existing.dois.has(c.doi)) || (c.title && existing.titles.has(normTitle(c.title)))
    if (!known) fresh.push(c)
  }

  console.log(`조회 ${seen.size}건 중 사이트에 없는 논문: ${fresh.length}건`)
  if (!fresh.length) return

  const enriched = []
  for (const c of fresh) enriched.push(await enrich(c))

  const today = new Date().toISOString().slice(0, 10)
  let id = existing.maxId
  const body = [
    `# 새 논문 후보 (${today} 조회)`,
    '',
    'ORCID·OpenAlex·Crossref에서 찾았지만 사이트 목록에 **아직 없는** 논문입니다.',
    '',
    '## 반영 방법',
    '1. 아래 후보가 정말 내 논문인지 확인합니다(동명이인·중복 등록이면 무시).',
    '2. 맞다면 코드 블록을 `src/data/local/seed/publications.ts` 배열 안에 붙여 넣습니다.',
    "3. `indexing`(SSCI·SCI·SCOPUS·KCI)을 채웁니다. 국문 논문은 한글 제목·`'KCI'`로 고쳐 주세요.",
    '   - 내 논문이 아니거나 이미 있는 논문의 영문·국문 중복이면 `scripts/publication-ignore.json`에 제목을 적어 두면 다음 달부터 나오지 않습니다.',
    '4. 이 이슈는 닫아 주세요. 다음 달 조회부터 이미 반영된 논문은 나오지 않습니다.',
    '',
    '---',
    '',
  ]
  enriched.forEach((c, i) => {
    id += 1
    body.push(
      `### ${i + 1}. ${c.title}`,
      '',
      `- 출처: ${c.source} · ${c.year ?? '연도 미상'} · ${c.venue || '학술지 미상'}`,
      c.doi ? `- DOI: https://doi.org/${c.doi}` : '- DOI 없음',
      '',
      '```ts',
      toSnippet(c, id),
      '```',
      '',
    )
  })

  const text = body.join('\n')
  if (outFile) {
    writeFileSync(outFile, text)
    console.log(`보고서 저장: ${outFile}`)
  } else {
    console.log(text)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
