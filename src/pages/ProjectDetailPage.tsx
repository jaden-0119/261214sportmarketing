import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { DiscussionSection } from '../components/discussion/DiscussionSection'
import { projectStatusKey } from '../components/labels'
import { SectionHeading } from '../components/SectionHeading'
import { Tag } from '../components/Tag'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'
import { formatYearMonth } from '../lib/date'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { id = '' } = useParams()
  const { portfolio } = useServices()
  const { t } = useI18n()
  const load = useCallback(async () => {
    const project = await portfolio.getProject(id)
    if (!project) return null
    // 관련 논문은 id로 각각 조회한다. 없는 논문(null)은 건너뛴다.
    const related = await Promise.all(
      project.relatedPublicationIds.map((pid) => portfolio.getPublication(pid)),
    )
    return { project, related: related.filter((p) => p !== null) }
  }, [portfolio, id])
  const { data, loading, error } = useAsync(load)
  useDocumentTitle(data?.project.title)

  if (!loading && !error && !data) return <NotFoundPage />

  return (
    <AsyncBoundary loading={loading} error={error}>
      {data && (
        <article>
          <Link to="/projects" className="text-sm text-km-blue-900 underline">
            {t('proj.back')}
          </Link>
          <h1 className="mt-4 text-2xl font-bold leading-snug text-km-blue-900 sm:text-3xl">
            {data.project.title}
          </h1>
          <div className="mt-2">
            <Tag tone={data.project.status === 'ongoing' ? 'amber' : 'slate'}>
              {t(projectStatusKey[data.project.status])}
            </Tag>
          </div>

          <section aria-labelledby="overview-heading" className="mt-10">
            <SectionHeading id="overview-heading">{t('proj.overview')}</SectionHeading>
            <p className="mt-4 text-[15px] leading-7">{data.project.summary}</p>
          </section>

          <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm shadow-sm">
            <dt className="font-semibold text-muted">{t('proj.period')}</dt>
            <dd>
              {formatYearMonth(data.project.startDate)} ~ {formatYearMonth(data.project.endDate)}
            </dd>
            <dt className="font-semibold text-muted">{t('proj.funder')}</dt>
            <dd>{data.project.funder}</dd>
            <dt className="font-semibold text-muted">{t('proj.members')}</dt>
            <dd>{data.project.members.join(', ')}</dd>
          </dl>

          <section aria-labelledby="related-heading" className="mt-10">
            <SectionHeading id="related-heading">{t('proj.related')}</SectionHeading>
            {data.related.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600">{t('proj.noRelated')}</p>
            ) : (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {data.related.map((p) => (
                  <li key={p.id}>
                    <Link to={`/publications/${p.id}`} className="text-km-blue-900 underline">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <DiscussionSection targetType="project" targetId={data.project.id} />
        </article>
      )}
    </AsyncBoundary>
  )
}
