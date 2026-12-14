import { Link } from 'react-router'
import type { Publication } from '../data/types'
import { publicationTypeLabel } from './labels'
import { Tag } from './Tag'

export function PublicationCard({ pub }: { pub: Publication }) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold text-blue-900">
        <Link to={`/publications/${pub.id}`} className="hover:underline">
          {pub.title}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-slate-700">{pub.authors.join(', ')}</p>
      <p className="text-sm text-slate-600">
        {pub.venue} · {pub.year}
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        <Tag tone="blue">{publicationTypeLabel[pub.type]}</Tag>
        {pub.indexing.map((i) => (
          <Tag key={i} tone="green">
            {i}
          </Tag>
        ))}
      </div>
    </article>
  )
}
