import { useCallback } from 'react'
import { CategoryTabs } from '../components/CategoryTabs'
import { PageHeader } from '../components/PageHeader'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { projectStatusKey } from '../components/labels'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import type { ProjectStatus } from '../data/types'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'

const STATUSES: ProjectStatus[] = ['ongoing', 'completed']

export function ProjectsPage() {
  const { portfolio } = useServices()
  const { t } = useI18n()
  useDocumentTitle(t('nav.projects'))
  const load = useCallback(() => portfolio.listProjects(), [portfolio])
  const { data, loading, error } = useAsync(load)

  return (
    <div>
      <PageHeader
        eyebrow={t('projs.eyebrow')}
        title={t('projs.title')}
        description={t('projs.desc')}
      />
      <CategoryTabs active="projects" />
      <AsyncBoundary loading={loading} error={error}>
        {STATUSES.map((status) => {
          const items = (data ?? []).filter((p) => p.status === status)
          return (
            <section key={status} aria-labelledby={`status-${status}`} className="mt-10 first:mt-0">
              <SectionHeading id={`status-${status}`}>
                {t(projectStatusKey[status])} ({items.length})
              </SectionHeading>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {items.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
                {items.length === 0 && <p className="text-sm text-slate-600">{t('projs.none')}</p>}
              </div>
            </section>
          )
        })}
      </AsyncBoundary>
    </div>
  )
}
