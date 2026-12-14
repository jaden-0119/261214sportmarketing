import type { ReactNode } from 'react'

/** 목록·소개 페이지 상단의 제목 영역 */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: ReactNode
}) {
  return (
    <header className="mb-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-km-red-700">{eyebrow}</p>
      <h1 className="mt-1 text-3xl font-bold text-km-blue-900 sm:text-4xl">{title}</h1>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
      )}
    </header>
  )
}
