import { useCallback } from 'react'
import { Link } from 'react-router'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { ProjectCard } from '../components/ProjectCard'
import { PublicationCard } from '../components/PublicationCard'
import { SectionHeading } from '../components/SectionHeading'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'

const linkClass =
  'inline-flex items-center rounded-md border border-white/30 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10'

export function HomePage() {
  useDocumentTitle()
  const { portfolio } = useServices()
  const { t } = useI18n()
  const load = useCallback(async () => {
    const [profile, publications, projects] = await Promise.all([
      portfolio.getProfile(),
      portfolio.listPublications(),
      portfolio.listProjects(),
    ])
    return { profile, publications, projects }
  }, [portfolio])
  const { data, loading, error } = useAsync(load)

  return (
    <AsyncBoundary loading={loading} error={error}>
      {data && (
        <>
          {/* 히어로: 전체 폭 네이비 배경에 교수 소개 */}
          <section aria-labelledby="profile-heading" className="bg-km-blue-900 text-white">
            <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-12 sm:flex-row sm:items-center sm:py-16">
              {data.profile.photoURL ? (
                <img
                  src={data.profile.photoURL}
                  alt={t('home.photoAlt', { name: data.profile.name })}
                  className="aspect-[800/1029] w-40 shrink-0 rounded-2xl object-cover ring-4 ring-gold-500/60 sm:w-44"
                />
              ) : (
                <div
                  role="img"
                  aria-label={t('home.photoPlaceholderLabel')}
                  className="flex aspect-[800/1029] w-40 shrink-0 items-center justify-center rounded-2xl bg-km-blue-800 text-sm text-slate-300 ring-4 ring-gold-500/60"
                >
                  {t('home.photoPlaceholder')}
                </div>
              )}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                  {data.profile.affiliation}
                </p>
                <h1 id="profile-heading" className="mt-1 text-3xl font-bold sm:text-4xl">
                  {data.profile.name}{' '}
                  <span className="text-xl font-normal text-slate-300">{data.profile.title}</span>
                </h1>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200">
                  {data.profile.bio}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label={t('home.interests')}>
                  {data.profile.interests.map((i) => (
                    <li
                      key={i}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white ring-1 ring-inset ring-white/20"
                    >
                      {i}
                    </li>
                  ))}
                </ul>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {data.profile.email && (
                    <li>
                      <a className={linkClass} href={`mailto:${data.profile.email}`}>
                        {t('home.email')}
                      </a>
                    </li>
                  )}
                  {data.profile.links.scholar && (
                    <li>
                      <a
                        className={linkClass}
                        href={data.profile.links.scholar}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Google Scholar
                      </a>
                    </li>
                  )}
                  {data.profile.links.orcid && (
                    <li>
                      <a
                        className={linkClass}
                        href={data.profile.links.orcid}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        ORCID
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </section>

          {/* 숫자 요약 */}
          <section aria-label={t('home.statsLabel')} className="border-b border-slate-200 bg-white">
            <dl className="mx-auto grid max-w-5xl grid-cols-3 divide-x divide-slate-200 px-4">
              {[
                [t('home.statPubs'), data.publications.length],
                [
                  t('home.statIndexed'),
                  data.publications.filter((p) =>
                    p.indexing.some((i) => i === 'SSCI' || i === 'SCI'),
                  ).length,
                ],
                [t('home.ongoing'), data.projects.filter((p) => p.status === 'ongoing').length],
              ].map(([label, value]) => (
                <div key={label} className="py-5 text-center">
                  <dd className="font-serif text-3xl font-bold text-km-blue-900">{value}</dd>
                  <dt className="mt-1 text-xs text-muted">{label}</dt>
                </div>
              ))}
            </dl>
          </section>

          <div className="mx-auto max-w-5xl space-y-14 px-4 py-12">
            <section aria-labelledby="recent-heading">
              <SectionHeading
                id="recent-heading"
                aside={
                  <Link to="/publications" className="font-medium text-km-blue-900 hover:underline">
                    {t('common.viewAll')}
                  </Link>
                }
              >
                {t('home.recent')}
              </SectionHeading>
              <div className="mt-5 space-y-3">
                {data.publications.slice(0, 3).map((p) => (
                  <PublicationCard key={p.id} pub={p} />
                ))}
              </div>
            </section>

            <section aria-labelledby="ongoing-heading">
              <SectionHeading
                id="ongoing-heading"
                aside={
                  <Link to="/projects" className="font-medium text-km-blue-900 hover:underline">
                    {t('common.viewAll')}
                  </Link>
                }
              >
                {t('home.ongoing')}
              </SectionHeading>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {data.projects
                  .filter((p) => p.status === 'ongoing')
                  .map((p) => (
                    <ProjectCard key={p.id} project={p} />
                  ))}
              </div>
            </section>
          </div>
        </>
      )}
    </AsyncBoundary>
  )
}
