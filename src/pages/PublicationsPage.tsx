import { useMemo, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { publicationTypeLabel } from '../components/labels'
import { PublicationCard } from '../components/PublicationCard'
import type { Indexing, Publication, PublicationType } from '../data/types'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useCallback } from 'react'

const INDEXING_OPTIONS: Indexing[] = ['SSCI', 'SCI', 'SCOPUS', 'KCI']

/** 제목·저자·키워드에 검색어가 포함되는지(대소문자 무시) */
function matchesQuery(pub: Publication, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return [pub.title, ...pub.authors, ...pub.keywords].some((s) => s.toLowerCase().includes(q))
}

const selectClass = 'mt-1 w-full rounded-md border border-slate-300 bg-white p-2 text-sm'

export function PublicationsPage() {
  useDocumentTitle('논문')
  const { portfolio } = useServices()
  const load = useCallback(() => portfolio.listPublications(), [portfolio])
  const { data, loading, error } = useAsync(load)

  const [query, setQuery] = useState('')
  const [year, setYear] = useState('')
  const [type, setType] = useState<PublicationType | ''>('')
  const [indexing, setIndexing] = useState<Indexing | ''>('')

  const years = useMemo(
    () => [...new Set((data ?? []).map((p) => p.year))].sort((a, b) => b - a),
    [data],
  )

  const filtered = useMemo(
    () =>
      (data ?? []).filter(
        (p) =>
          matchesQuery(p, query) &&
          (!year || p.year === Number(year)) &&
          (!type || p.type === type) &&
          (!indexing || p.indexing.includes(indexing)),
      ),
    [data, query, year, type, indexing],
  )

  return (
    <div>
      <PageHeader
        eyebrow="Publications"
        title="논문"
        description="학술지·학술대회·저서 실적입니다. 제목을 누르면 초록, APA 인용, 토론으로 이동합니다."
      />
      <AsyncBoundary loading={loading} error={error}>
        <form
          role="search"
          aria-label="논문 검색 및 필터"
          onSubmit={(e) => e.preventDefault()}
          className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-3"
        >
          <div className="sm:col-span-3">
            <label htmlFor="pub-search" className="text-sm font-medium text-navy-900">
              검색 (제목·저자·키워드)
            </label>
            <input
              id="pub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="mt-1 w-full rounded-md border border-slate-300 p-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="pub-year" className="text-sm font-medium text-navy-900">
              연도
            </label>
            <select
              id="pub-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={selectClass}
            >
              <option value="">전체</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pub-type" className="text-sm font-medium text-navy-900">
              유형
            </label>
            <select
              id="pub-type"
              value={type}
              onChange={(e) => setType(e.target.value as PublicationType | '')}
              className={selectClass}
            >
              <option value="">전체</option>
              {(Object.keys(publicationTypeLabel) as PublicationType[]).map((t) => (
                <option key={t} value={t}>
                  {publicationTypeLabel[t]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pub-indexing" className="text-sm font-medium text-navy-900">
              색인
            </label>
            <select
              id="pub-indexing"
              value={indexing}
              onChange={(e) => setIndexing(e.target.value as Indexing | '')}
              className={selectClass}
            >
              <option value="">전체</option>
              {INDEXING_OPTIONS.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>
        </form>

        <p role="status" className="mt-6 text-sm font-medium text-muted">
          {filtered.length}편
        </p>
        <div className="mt-3 space-y-3">
          {filtered.map((p) => (
            <PublicationCard key={p.id} pub={p} />
          ))}
          {filtered.length === 0 && <p className="text-slate-600">조건에 맞는 논문이 없습니다.</p>}
        </div>
      </AsyncBoundary>
    </div>
  )
}
