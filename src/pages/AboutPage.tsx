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
              {profile.lab.subtitle && (
                <p className="mt-2 font-serif text-lg text-km-blue-900">{profile.lab.subtitle}</p>
              )}
              <p className="mt-4 text-[15px] leading-7">{profile.lab.description}</p>
              {profile.lab.paragraphs?.map((para) => (
                <p key={para} className="mt-4 text-[15px] leading-7">
                  {para}
                </p>
              ))}
              {profile.lab.philosophy && (
                <figure className="mt-6 rounded-lg border-l-4 border-km-red bg-km-blue-50 p-4">
                  <figcaption className="text-xs font-semibold uppercase tracking-[0.18em] text-km-red-700">
                    {t('about.philosophy')}
                  </figcaption>
                  <blockquote className="mt-1 font-serif text-lg text-km-blue-900">
                    {profile.lab.philosophy}
                  </blockquote>
                </figure>
              )}
              {profile.lab.notes.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm">
                  {profile.lab.notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </section>
            {profile.researchAreas && profile.researchAreas.length > 0 && (
              <section aria-labelledby="areas-heading">
                <SectionHeading id="areas-heading">{t('about.areas')}</SectionHeading>
                <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead className="bg-km-blue-900 text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {t('about.areaField')}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {t('about.areaTopics')}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {profile.researchAreas.map((a) => (
                        <tr key={a.field}>
                          <th
                            scope="row"
                            className="whitespace-nowrap px-4 py-3 font-semibold text-km-blue-900"
                          >
                            {a.field}
                          </th>
                          <td className="px-4 py-3">{a.topics}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
            {profile.intro && profile.intro.length > 0 && (
              <section aria-labelledby="pi-heading">
                <SectionHeading id="pi-heading">{t('about.researcher')}</SectionHeading>
                <p className="mt-4 font-serif text-lg font-bold text-km-blue-900">
                  {profile.name} {t('about.phd')}
                </p>
                <p className="text-sm text-muted">
                  {profile.title} | {profile.affiliation}
                </p>
                {profile.intro.map((para) => (
                  <p key={para} className="mt-4 text-[15px] leading-7">
                    {para}
                  </p>
                ))}
              </section>
            )}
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
                {profile.lab.phone && (
                  <>
                    <dt className="font-semibold text-muted">{t('about.phone')}</dt>
                    <dd>
                      <a className="text-km-blue-900 underline" href={`tel:${profile.lab.phone}`}>
                        {profile.lab.phone}
                      </a>
                    </dd>
                  </>
                )}
                {profile.lab.fax && (
                  <>
                    <dt className="font-semibold text-muted">{t('about.fax')}</dt>
                    <dd>{profile.lab.fax}</dd>
                  </>
                )}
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
