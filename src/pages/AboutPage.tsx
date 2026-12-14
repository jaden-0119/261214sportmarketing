import { useCallback } from 'react'
import { PageHeader } from '../components/PageHeader'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { SectionHeading } from '../components/SectionHeading'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'

export function AboutPage() {
  const { portfolio } = useServices()
  const { t } = useI18n()
  useDocumentTitle(t('nav.about'))
  const load = useCallback(() => portfolio.getProfile(), [portfolio])
  const { data: profile, loading, error } = useAsync(load)

  return (
    <div>
      <PageHeader eyebrow={t('about.eyebrow')} title={t('about.title')} />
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
              <SectionHeading id="contact-heading">{t('about.contact')}</SectionHeading>
              <dl className="mt-4 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-2 rounded-xl border border-slate-200 bg-white p-5 text-sm shadow-sm">
                <dt className="font-semibold text-muted">{t('about.pi')}</dt>
                <dd>
                  {profile.name} ({profile.affiliation})
                </dd>
                <dt className="font-semibold text-muted">{t('about.email')}</dt>
                <dd>
                  <a className="text-km-blue-900 underline" href={`mailto:${profile.email}`}>
                    {profile.email}
                  </a>
                </dd>
                <dt className="font-semibold text-muted">{t('about.location')}</dt>
                <dd>{profile.lab.address}</dd>
                {profile.links.website && (
                  <>
                    <dt className="font-semibold text-muted">{t('about.website')}</dt>
                    <dd>
                      <a
                        className="text-km-blue-900 underline"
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
