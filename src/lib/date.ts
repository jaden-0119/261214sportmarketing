/** 날짜 유틸. 외부 라이브러리 없이 한국어/영어 표기만 필요해서 직접 구현했다. */
import { createT } from '../i18n/languageContext'
import type { Lang } from '../i18n/messages'

const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** "3시간 전" / "3 h ago" 형식. 일주일이 지나면 날짜로 표시한다. now는 테스트를 위해 주입 가능. */
export function formatRelativeTime(iso: string, lang: Lang = 'ko', now: Date = new Date()): string {
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return ''
  const t = createT(lang)
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000)

  if (seconds < MINUTE) return t('time.justNow')
  if (seconds < HOUR) return t('time.minutes', { n: Math.floor(seconds / MINUTE) })
  if (seconds < DAY) return t('time.hours', { n: Math.floor(seconds / HOUR) })
  if (seconds < 7 * DAY) return t('time.days', { n: Math.floor(seconds / DAY) })
  return formatDate(iso, lang)
}

/** "2025. 1. 1." (ko) / "Jan 1, 2025" (en) */
export function formatDate(iso: string, lang: Lang = 'ko'): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString(lang === 'en' ? 'en-US' : 'ko-KR', {
    year: 'numeric',
    month: lang === 'en' ? 'short' : 'numeric',
    day: 'numeric',
  })
}

/** "2025-03" → "2025.03" (프로젝트 기간 표시용) */
export function formatYearMonth(value: string): string {
  return value ? value.replace(/-/g, '.') : ''
}
