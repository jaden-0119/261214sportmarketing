import { useCallback } from 'react'
import { AsyncBoundary } from '../components/AsyncBoundary'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { useAsync } from '../hooks/useAsync'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useServices } from '../hooks/useServices'
import { useI18n } from '../i18n/useI18n'

/** 학력·경력·수상·자격 등 약력 페이지. 내용은 profile.cv(언어별)에서 온다. */
export function CvPage() {
  const { portfolio } = useServices()
  const { t } = useI18n()
  useDocumentTitle(t('nav.cv'))
  const load = useCallback(() => portfolio.getProfile(), [portfolio])
  const { data: profile, loading, error } = useAsync(load)
  const sections = profile?.cv ?? []

  return (
    <div>
      <PageHeader eyebrow={t('cv.eyebrow')} title={t('cv.title')} description={t('cv.desc')} />
      <AsyncBoundary loading={loading} error={error}>
        {sections.length === 0 ? (
          <p className="text-muted">{t('cv.empty')}</p>
        ) : (
          <div className="space-y-12">
            {sections.map((section) => (
              <section key={section.id} aria-labelledby={`cv-${section.id}`}>
                <SectionHeading id={`cv-${section.id}`}>{section.title}</SectionHeading>
                <div className="mt-5 space-y-6">
                  {section.groups.map((group, gi) => (
                    <div key={group.heading ?? gi}>
                      {group.heading && (
                        <h3 className="mb-2 text-sm font-semibold text-km-blue-900">
                          {group.heading}
                        </h3>
                      )}
                      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-sm">
                        {group.entries.map((entry) => (
                          <li key={entry.text} className="px-5 py-3 text-[15px]">
                            <p>{entry.text}</p>
                            {entry.detail && (
                              <p className="mt-0.5 text-sm text-muted">{entry.detail}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </AsyncBoundary>
    </div>
  )
}
