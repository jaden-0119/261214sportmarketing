import { useCallback } from 'react'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { projectStatusLabel } from '../components/labels'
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
      <h1 className="text-2xl font-bold">연구 프로젝트</h1>
      <AsyncBoundary loading={loading} error={error}>
        {STATUSES.map((status) => {
          const items = (data ?? []).filter((p) => p.status === status)
          return (
            <section key={status} aria-labelledby={`status-${status}`} className="mt-6">
              <h2 id={`status-${status}`} className="text-lg font-bold">
                {projectStatusLabel[status]} ({items.length})
              </h2>
              <div className="mt-3 space-y-3">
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
