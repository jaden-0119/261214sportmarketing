import { useCallback } from 'react'
import { Link } from 'react-router'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { ProjectCard } from '../components/ProjectCard'
import { PublicationCard } from '../components/PublicationCard'
import { Tag } from '../components/Tag'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'

export function HomePage() {
  useDocumentTitle()
  const { portfolio } = useServices()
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
        <div className="space-y-12">
          <section aria-labelledby="profile-heading" className="flex flex-col gap-6 sm:flex-row">
            {data.profile.photoURL ? (
              <img
                src={data.profile.photoURL}
                alt={`${data.profile.name} 프로필 사진`}
                className="h-36 w-36 rounded-lg object-cover"
              />
            ) : (
              <div
                role="img"
                aria-label="프로필 사진 자리"
                className="flex h-36 w-36 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-sm text-slate-600"
              >
                사진 자리
              </div>
            )}
            <div>
              <h1 id="profile-heading" className="text-2xl font-bold">
                {data.profile.name}
              </h1>
              <p className="text-slate-700">
                {data.profile.affiliation} · {data.profile.title}
              </p>
              <p className="mt-3 text-sm leading-relaxed">{data.profile.bio}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="연구 관심 분야">
                {data.profile.interests.map((i) => (
                  <li key={i}>
                    <Tag tone="blue">{i}</Tag>
                  </li>
                ))}
              </ul>
              <ul className="mt-3 flex flex-wrap gap-4 text-sm">
                {data.profile.email && (
                  <li>
                    <a className="text-blue-800 underline" href={`mailto:${data.profile.email}`}>
                      이메일
                    </a>
                  </li>
                )}
                {data.profile.links.scholar && (
                  <li>
                    <a
                      className="text-blue-800 underline"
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
                      className="text-blue-800 underline"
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
          </section>

          <section aria-labelledby="recent-heading">
            <div className="flex items-baseline justify-between">
              <h2 id="recent-heading" className="text-xl font-bold">
                최근 논문
              </h2>
              <Link to="/publications" className="text-sm text-blue-800 underline">
                전체 보기
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {data.publications.slice(0, 3).map((p) => (
                <PublicationCard key={p.id} pub={p} />
              ))}
            </div>
          </section>

          <section aria-labelledby="ongoing-heading">
            <div className="flex items-baseline justify-between">
              <h2 id="ongoing-heading" className="text-xl font-bold">
                진행 중 프로젝트
              </h2>
              <Link to="/projects" className="text-sm text-blue-800 underline">
                전체 보기
              </Link>
            </div>
            <div className="mt-4 space-y-3">
              {data.projects
                .filter((p) => p.status === 'ongoing')
                .map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
            </div>
          </section>
        </div>
      )}
    </AsyncBoundary>
  )
}
