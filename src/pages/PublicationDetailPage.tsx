import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { CopyCitationButton } from '../components/CopyCitationButton'
import { DiscussionSection } from '../components/discussion/DiscussionSection'
import { publicationTypeKey } from '../components/labels'
import { SectionHeading } from '../components/SectionHeading'
import { Tag } from '../components/Tag'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'
import { doiToUrl, formatApaCitation } from '../lib/apa'
import { NotFoundPage } from './NotFoundPage'

export function PublicationDetailPage() {
  const { id = '' } = useParams()
  const { portfolio } = useServices()
  const { t } = useI18n()
  const load = useCallback(() => portfolio.getPublication(id), [portfolio, id])
  const { data: pub, loading, error } = useAsync(load)
  useDocumentTitle(pub?.title)

  if (!loading && !error && !pub) return <NotFoundPage />

  return (
    <AsyncBoundary loading={loading} error={error}>
      {pub && (
        <article>
          <Link to="/publications" className="text-sm text-km-blue-900 underline">
            {t('pub.back')}
          </Link>
          <h1 className="mt-4 text-2xl font-bold leading-snug text-km-blue-900 sm:text-3xl">
            {pub.title}
          </h1>
          <p className="mt-3 text-base text-ink">{pub.authors.join(', ')}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            <Tag tone="blue">{t(publicationTypeKey[pub.type])}</Tag>
            {pub.indexing.map((i) => (
              <Tag key={i} tone="green">
                {i}
              </Tag>
            ))}
          </div>

          <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm shadow-sm">
            <dt className="font-semibold text-muted">{t('pub.venue')}</dt>
            <dd>{pub.venue}</dd>
            <dt className="font-semibold text-muted">{t('pub.year')}</dt>
            <dd>{pub.year}</dd>
            {pub.volume && (
              <>
                <dt className="font-semibold text-muted">{t('pub.volIssue')}</dt>
                <dd>
                  {pub.volume}
                  {pub.issue ? `(${pub.issue})` : ''}
                </dd>
              </>
            )}
            {pub.pages && (
              <>
                <dt className="font-semibold text-muted">{t('pub.pages')}</dt>
                <dd>{pub.pages}</dd>
              </>
            )}
            <dt className="font-semibold text-muted">{t('pub.doi')}</dt>
            <dd>
              {pub.doi ? (
                <a
                  className="text-km-blue-900 underline"
                  href={doiToUrl(pub.doi)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {doiToUrl(pub.doi)}
                </a>
              ) : (
                <span className="text-slate-600">{t('pub.noDoi')}</span>
              )}
            </dd>
            {pub.url && (
              <>
                <dt className="font-semibold text-muted">{t('pub.link')}</dt>
                <dd>
                  <a
                    className="text-km-blue-900 underline"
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

          {(pub.abstract || pub.keywords.length > 0) && (
            <section aria-labelledby="abstract-heading" className="mt-10">
              <SectionHeading id="abstract-heading">{t('pub.abstract')}</SectionHeading>
              <p className="mt-4 text-[15px] leading-7">{pub.abstract}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t('pub.keywords')}>
                {pub.keywords.map((k) => (
                  <li key={k}>
                    <Tag>{k}</Tag>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section aria-labelledby="cite-heading" className="mt-10">
            <SectionHeading id="cite-heading">{t('pub.cite')}</SectionHeading>
            <p className="mt-4 rounded-lg border-l-4 border-km-red bg-km-blue-50 p-4 font-serif text-sm leading-relaxed">
              {formatApaCitation(pub)}
            </p>
            <p className="mt-1 text-xs text-slate-600">{t('pub.citeNote')}</p>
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
