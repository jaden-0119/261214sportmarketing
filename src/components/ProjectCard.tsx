import { Link } from 'react-router'
import type { Project } from '../data/types'
import { formatYearMonth } from '../lib/date'
import { useI18n } from '../i18n/useI18n'
import { projectStatusKey } from './labels'
import { Tag } from './Tag'

export function ProjectCard({ project }: { project: Project }) {
  const { t } = useI18n()
  return (
    <article className="group rounded-xl border border-slate-200 border-l-4 border-l-gold-500 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone={project.status === 'ongoing' ? 'amber' : 'slate'}>
          {t(projectStatusKey[project.status])}
        </Tag>
        <span className="text-xs text-muted">
          {formatYearMonth(project.startDate)} ~ {formatYearMonth(project.endDate)}
        </span>
      </div>
      <h3 className="mt-2 text-base font-semibold leading-snug text-km-blue-900">
        <Link to={`/projects/${project.id}`} className="group-hover:underline">
          {project.title}
        </Link>
      </h3>
      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
      <p className="mt-3 text-xs text-muted">{t('common.fundedBy', { funder: project.funder })}</p>
    </article>
  )
}
