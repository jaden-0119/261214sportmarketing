import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { CopyCitationButton } from '../components/CopyCitationButton'
import { DiscussionSection } from '../components/discussion/DiscussionSection'
import { publicationTypeLabel } from '../components/labels'
import { Tag } from '../components/Tag'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { doiToUrl, formatApaCitation } from '../lib/apa'
import { NotFoundPage } from './NotFoundPage'

export function PublicationDetailPage() {
  const { id = '' } = useParams()
  const { portfolio } = useServices()
  const load = useCallback(() => portfolio.getPublication(id), [portfolio, id])
  const { data: pub, loading, error } = useAsync(load)
  useDocumentTitle(pub?.title)

  if (!loading && !error && !pub) return <NotFoundPage />

  return (
    <AsyncBoundary loading={loading} error={error}>
      {pub && (
        <article>
          <Link to="/publications" className="text-sm text-blue-800 underline">
            ← 논문 목록
          </Link>
          <h1 className="mt-3 text-2xl font-bold">{pub.title}</h1>
          <p className="mt-2 text-slate-700">{pub.authors.join(', ')}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Tag tone="blue">{publicationTypeLabel[pub.type]}</Tag>
            {pub.indexing.map((i) => (
              <Tag key={i} tone="green">
                {i}
              </Tag>
            ))}
          </div>

          <dl className="mt-4 grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="font-semibold">게재지</dt>
            <dd>{pub.venue}</dd>
            <dt className="font-semibold">연도</dt>
            <dd>{pub.year}</dd>
            {pub.volume && (
              <>
                <dt className="font-semibold">권(호)</dt>
                <dd>
                  {pub.volume}
                  {pub.issue ? `(${pub.issue})` : ''}
                </dd>
              </>
            )}
            {pub.pages && (
              <>
                <dt className="font-semibold">페이지</dt>
                <dd>{pub.pages}</dd>
              </>
            )}
            <dt className="font-semibold">DOI</dt>
            <dd>
              {pub.doi ? (
                <a
                  className="text-blue-800 underline"
                  href={doiToUrl(pub.doi)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {doiToUrl(pub.doi)}
                </a>
              ) : (
                <span className="text-slate-600">등록된 DOI 없음</span>
              )}
            </dd>
            {pub.url && (
              <>
                <dt className="font-semibold">원문 링크</dt>
                <dd>
                  <a
                    className="text-blue-800 underline"
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pub.url}
                  </a>
                </dd>
              </>
            )}
          </dl>

          <section aria-labelledby="abstract-heading" className="mt-6">
            <h2 id="abstract-heading" className="text-lg font-bold">
              초록
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{pub.abstract}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="키워드">
              {pub.keywords.map((k) => (
                <li key={k}>
                  <Tag>{k}</Tag>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="cite-heading" className="mt-6">
            <h2 id="cite-heading" className="text-lg font-bold">
              인용 (APA 7)
            </h2>
            <p className="mt-2 rounded bg-slate-100 p-3 text-sm">{formatApaCitation(pub)}</p>
            <p className="mt-1 text-xs text-slate-600">
              붙여넣은 뒤 학술지명과 권 번호는 이탤릭으로 바꿔 주세요.
            </p>
            <div className="mt-2">
              <CopyCitationButton text={formatApaCitation(pub)} />
            </div>
          </section>

          <DiscussionSection targetType="publication" targetId={pub.id} />
        </article>
      )}
    </AsyncBoundary>
  )
}
