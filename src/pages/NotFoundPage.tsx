import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'

export function NotFoundPage() {
  const { t } = useI18n()
  useDocumentTitle(t('nf.title'))
  return (
    <div className="py-16 text-center">
      <p className="font-serif text-6xl font-bold text-km-red-700">404</p>
      <h1 className="sr-only">{t('nf.title')}</h1>
      <p className="mt-2 text-muted">{t('nf.text')}</p>
      <Link to="/" className="mt-4 inline-block text-km-blue-900 underline">
        {t('nf.home')}
      </Link>
    </div>
  )
}
