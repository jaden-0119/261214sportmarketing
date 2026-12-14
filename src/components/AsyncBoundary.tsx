import type { ReactNode } from 'react'
import { useI18n } from '../i18n/useI18n'

/** 로딩·오류 상태를 일관되게 보여 준다. */
export function AsyncBoundary({
  loading,
  error,
  children,
}: {
  loading: boolean
  error: Error | null
  children: ReactNode
}) {
  const { t } = useI18n()
  if (error) {
    return (
      <p role="alert" className="rounded bg-red-50 p-4 text-red-800">
        {t('async.error', { msg: error.message })}
      </p>
    )
  }
  if (loading) {
    return (
      <p role="status" className="text-slate-600">
        {t('async.loading')}
      </p>
    )
  }
  return <>{children}</>
}
