import { useCallback } from 'react'
import { PageHeader } from '../components/PageHeader'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { projectStatusLabel } from '../components/labels'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import type { ProjectStatus } from '../data/types'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'

const STATUSES: ProjectStatus[] = ['ongoing', 'completed']

export function ProjectsPage() {
  useDocumentTitle('연구 프로젝트')
  const { portfolio } = useServices()
  const load = useCallback(() => portfolio.listProjects(), [portfolio])
  const { data, loading, error } = useAsync(load)

  return (
    <div>
      <PageHeader
        eyebrow="Research Projects"
        title="연구 프로젝트"
        description="진행 중이거나 완료한 연구 과제입니다."
      />
      <AsyncBoundary loading={loading} error={error}>
        {STATUSES.map((status) => {
          const items = (data ?? []).filter((p) => p.status === status)
          return (
            <section key={status} aria-labelledby={`status-${status}`} className="mt-10 first:mt-0">
              <SectionHeading id={`status-${status}`}>
                {projectStatusLabel[status]} ({items.length})
              </SectionHeading>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {items.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
                {items.length === 0 && (
                  <p className="text-sm text-slate-600">해당하는 프로젝트가 없습니다.</p>
                )}
              </div>
            </section>
          )
        })}
      </AsyncBoundary>
    </div>
  )
}
