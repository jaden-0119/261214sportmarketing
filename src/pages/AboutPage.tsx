import { useCallback } from 'react'
import { PageHeader } from '../components/PageHeader'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { SectionHeading } from '../components/SectionHeading'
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
      <PageHeader eyebrow="About the Lab" title="연구실 소개" />
      <AsyncBoundary loading={loading} error={error}>
        {profile && (
          <div className="space-y-10">
            <section aria-labelledby="lab-heading">
              <SectionHeading id="lab-heading">{profile.lab.name}</SectionHeading>
              <p className="mt-4 text-[15px] leading-7">{profile.lab.description}</p>
              {profile.lab.notes.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                  {profile.lab.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </section>
            <section aria-labelledby="contact-heading">
              <SectionHeading id="contact-heading">연락처</SectionHeading>
              <dl className="mt-4 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm shadow-sm">
                <dt className="font-semibold text-muted">담당 교수</dt>
                <dd>
                  {profile.name} ({profile.affiliation})
                </dd>
                <dt className="font-semibold text-muted">이메일</dt>
                <dd>
                  <a className="text-navy-700 underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </dd>
                <dt className="font-semibold text-muted">위치</dt>
                <dd>{profile.lab.address}</dd>
                {profile.links.website && (
                  <>
                    <dt className="font-semibold text-muted">웹사이트</dt>
                    <dd>
                      <a
                        className="text-navy-700 underline"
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
