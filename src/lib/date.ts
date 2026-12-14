/** 날짜 유틸. 외부 라이브러리 없이 한국어 표기만 필요해서 직접 구현했다. */

const MINUTE = 60
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

/** "3시간 전" 형식. 일주일이 지나면 날짜로 표시한다. now는 테스트를 위해 주입 가능. */
export function formatRelativeTime(iso: string, now: Date = new Date()): string {
  const then = new Date(iso)
  if (Number.isNaN(then.getTime())) return ''
  const seconds = Math.floor((now.getTime() - then.getTime()) / 1000)

  if (seconds < MINUTE) return '방금 전'
  if (seconds < HOUR) return `${Math.floor(seconds / MINUTE)}분 전`
  if (seconds < DAY) return `${Math.floor(seconds / HOUR)}시간 전`
  if (seconds < 7 * DAY) return `${Math.floor(seconds / DAY)}일 전`
  return formatDate(iso)
}

/** "2025. 1. 1." 형식 */
export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('ko-KR', { year: 'numeric', month: 'numeric', day: 'numeric' })
}

/** "2025-03" → "2025.03" (프로젝트 기간 표시용) */
export function formatYearMonth(value: string): string {
  return value ? value.replace(/-/g, '.') : ''
}
