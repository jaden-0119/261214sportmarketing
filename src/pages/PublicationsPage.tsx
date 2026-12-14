import { useMemo, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { publicationTypeKey } from '../components/labels'
import { PublicationCard } from '../components/PublicationCard'
import type { Indexing, Publication, PublicationType } from '../data/types'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'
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
  const { portfolio } = useServices()
  const { t } = useI18n()
  useDocumentTitle(t('nav.publications'))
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
        eyebrow={t('pubs.eyebrow')}
        title={t('pubs.title')}
        description={t('pubs.desc')}
      />
      <AsyncBoundary loading={loading} error={error}>
        <form
          role="search"
          aria-label={t('pubs.filterLabel')}
          onSubmit={(e) => e.preventDefault()}
          className="grid gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-3"
        >
          <div className="sm:col-span-3">
            <label htmlFor="pub-search" className="text-sm font-medium text-km-blue-900">
              {t('pubs.search')}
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
            <label htmlFor="pub-year" className="text-sm font-medium text-km-blue-900">
              {t('pubs.year')}
            </label>
            <select
              id="pub-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className={selectClass}
            >
              <option value="">{t('pubs.all')}</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pub-type" className="text-sm font-medium text-km-blue-900">
              {t('pubs.type')}
            </label>
            <select
              id="pub-type"
              value={type}
              onChange={(e) => setType(e.target.value as PublicationType | '')}
              className={selectClass}
            >
              <option value="">{t('pubs.all')}</option>
              {(Object.keys(publicationTypeKey) as PublicationType[]).map((ty) => (
                <option key={ty} value={ty}>
                  {t(publicationTypeKey[ty])}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="pub-indexing" className="text-sm font-medium text-km-blue-900">
              {t('pubs.indexing')}
            </label>
            <select
              id="pub-indexing"
              value={indexing}
              onChange={(e) => setIndexing(e.target.value as Indexing | '')}
              className={selectClass}
            >
              <option value="">{t('pubs.all')}</option>
              {INDEXING_OPTIONS.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>
        </form>

        <p role="status" className="mt-6 text-sm font-medium text-muted">
          {t('pubs.count', { n: filtered.length })}
        </p>
        <div className="mt-3 space-y-3">
          {filtered.map((p) => (
            <PublicationCard key={p.id} pub={p} />
          ))}
          {filtered.length === 0 && <p className="text-slate-600">{t('pubs.none')}</p>}
        </div>
      </AsyncBoundary>
    </div>
  )
}
