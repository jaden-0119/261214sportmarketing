import { Link } from 'react-router'
import { formatYearMonth } from '../lib/date'
import type { Project } from '../data/types'
import { projectStatusLabel } from './labels'
import { Tag } from './Tag'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone={project.status === 'ongoing' ? 'amber' : 'slate'}>
          {projectStatusLabel[project.status]}
        </Tag>
        <span className="text-sm text-slate-600">
          {formatYearMonth(project.startDate)} ~ {formatYearMonth(project.endDate)}
        </span>
      </div>
      <h3 className="mt-1 text-base font-semibold text-blue-900">
        <Link to={`/projects/${project.id}`} className="hover:underline">
          {project.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate-700">{project.summary}</p>
    </article>
  )
}
