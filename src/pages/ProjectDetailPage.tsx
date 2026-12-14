import { useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { DiscussionSection } from '../components/discussion/DiscussionSection'
import { projectStatusLabel } from '../components/labels'
import { Tag } from '../components/Tag'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { formatYearMonth } from '../lib/date'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { id = '' } = useParams()
  const { portfolio } = useServices()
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
          <Link to="/projects" className="text-sm text-blue-800 underline">
            ← 프로젝트 목록
          </Link>
          <h1 className="mt-3 text-2xl font-bold">{data.project.title}</h1>
          <div className="mt-2">
            <Tag tone={data.project.status === 'ongoing' ? 'amber' : 'slate'}>
              {projectStatusLabel[data.project.status]}
            </Tag>
          </div>

          <section aria-labelledby="overview-heading" className="mt-6">
            <h2 id="overview-heading" className="text-lg font-bold">
              개요
            </h2>
            <p className="mt-2 text-sm leading-relaxed">{data.project.summary}</p>
          </section>

          <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm">
            <dt className="font-semibold">기간</dt>
            <dd>
              {formatYearMonth(data.project.startDate)} ~ {formatYearMonth(data.project.endDate)}
            </dd>
            <dt className="font-semibold">지원 기관</dt>
            <dd>{data.project.funder}</dd>
            <dt className="font-semibold">참여자</dt>
            <dd>{data.project.members.join(', ')}</dd>
          </dl>

          <section aria-labelledby="related-heading" className="mt-6">
            <h2 id="related-heading" className="text-lg font-bold">
              관련 논문
            </h2>
            {data.related.length === 0 ? (
              <p className="mt-2 text-sm text-slate-600">연결된 논문이 없습니다.</p>
            ) : (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {data.related.map((p) => (
                  <li key={p.id}>
                    <Link to={`/publications/${p.id}`} className="text-blue-800 underline">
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
