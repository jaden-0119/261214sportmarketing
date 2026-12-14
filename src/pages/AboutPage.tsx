import { useCallback } from 'react'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'

export function AboutPage() {
  useDocumentTitle('연구실 소개')
  const { portfolio } = useServices()
  const load = useCallback(() => portfolio.getProfile(), [portfolio])
  const { data: profile, loading, error } = useAsync(load)

  return (
    <div>
      <h1 className="text-2xl font-bold">연구실 소개</h1>
      <AsyncBoundary loading={loading} error={error}>
        {profile && (
          <div className="mt-4 space-y-8">
            <section aria-labelledby="lab-heading">
              <h2 id="lab-heading" className="text-lg font-bold">
                {profile.lab.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed">{profile.lab.description}</p>
              {profile.lab.notes.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                  {profile.lab.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </section>
            <section aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="text-lg font-bold">
                연락처
              </h2>
              <dl className="mt-2 grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm">
                <dt className="font-semibold">담당 교수</dt>
                <dd>
                  {profile.name} ({profile.affiliation})
                </dd>
                <dt className="font-semibold">이메일</dt>
                <dd>
                  <a className="text-blue-800 underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </dd>
                <dt className="font-semibold">위치</dt>
                <dd>{profile.lab.address}</dd>
                {profile.links.website && (
                  <>
                    <dt className="font-semibold">웹사이트</dt>
                    <dd>
                      <a
                        className="text-blue-800 underline"
                        href={profile.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {profile.links.website}
                      </a>
                    </dd>
                  </>
                )}
              </dl>
            </section>
          </div>
        )}
      </AsyncBoundary>
    </div>
  )
}
