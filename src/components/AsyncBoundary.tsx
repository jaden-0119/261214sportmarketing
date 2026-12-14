import type { ReactNode } from 'react'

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
  if (error) {
    return (
      <p role="alert" className="rounded bg-red-50 p-4 text-red-800">
        데이터를 불러오지 못했습니다: {error.message}
      </p>
    )
  }
  if (loading) {
    return (
      <p role="status" className="text-slate-600">
        불러오는 중…
      </p>
    )
  }
  return <>{children}</>
}
