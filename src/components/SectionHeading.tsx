import type { ReactNode } from 'react'

/** 섹션 제목: 왼쪽 금색 막대로 위계를 분명히 하고, 오른쪽에 보조 링크 등을 둘 수 있다. */
export function SectionHeading({
  id,
  children,
  aside,
}: {
  id?: string
  children: ReactNode
  aside?: ReactNode
}) {
  return (
    <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-3">
      <h2
        id={id}
        className="flex items-center gap-3 text-xl font-bold text-km-blue-900 sm:text-2xl"
      >
        <span aria-hidden="true" className="h-6 w-1 rounded-full bg-gold-500" />
        {children}
      </h2>
      {aside && <div className="text-sm">{aside}</div>}
    </div>
  )
}
