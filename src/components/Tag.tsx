import type { ReactNode } from 'react'

const tones = {
  slate: 'bg-slate-100 text-slate-800',
  blue: 'bg-blue-100 text-blue-900',
  green: 'bg-emerald-100 text-emerald-900',
  amber: 'bg-amber-100 text-amber-900',
} as const

export function Tag({
  children,
  tone = 'slate',
}: {
  children: ReactNode
  tone?: keyof typeof tones
}) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${tones[tone]}`}>
      {children}
    </span>
  )
}
