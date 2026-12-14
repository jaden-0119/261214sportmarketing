import { Link } from 'react-router'
import type { Publication } from '../data/types'
import { useI18n } from '../i18n/useI18n'
import { publicationTypeKey } from './labels'
import { Tag } from './Tag'

/** 왼쪽에 연도를 크게 두어 논문 목록을 연구 이력(CV)처럼 훑어볼 수 있게 한다. */
export function PublicationCard({ pub }: { pub: Publication }) {
  const { t, lang } = useI18n()
  return (
    <article className="group flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-km-blue-900/40 hover:shadow-md">
      <p
        aria-label={lang === 'ko' ? `${pub.year}년` : String(pub.year)}
        className="w-14 shrink-0 font-serif text-xl font-bold text-km-red-700"
      >
        {pub.year}
      </p>
      <div className="min-w-0">
        <h3 className="text-base font-semibold leading-snug text-km-blue-900">
          <Link to={`/publications/${pub.id}`} className="group-hover:underline">
            {pub.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-ink">{pub.authors.join(', ')}</p>
        <p className="text-sm italic text-muted">{pub.venue}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag tone="blue">{t(publicationTypeKey[pub.type])}</Tag>
          {pub.indexing.map((i) => (
            <Tag key={i} tone="green">
              {i}
            </Tag>
          ))}
        </div>
      </div>
    </article>
  )
}
