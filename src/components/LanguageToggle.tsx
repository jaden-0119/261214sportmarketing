import { useI18n } from '../i18n/useI18n'
import type { Lang } from '../i18n/messages'

const options: { value: Lang; label: string; aria: string }[] = [
  { value: 'ko', label: '한국어', aria: '한국어' },
  { value: 'en', label: 'EN', aria: 'English' },
]

/** 한국어/영어 전환 버튼. 현재 선택은 aria-pressed로 스크린리더에도 알린다. */
export function LanguageToggle() {
  const { lang, setLang, t } = useI18n()
  return (
    <div
      role="group"
      aria-label={t('lang.label')}
      className="flex overflow-hidden rounded-md border border-slate-300 text-xs font-semibold"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-label={o.aria}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={`px-2.5 py-1.5 transition-colors ${
            lang === o.value
              ? 'bg-km-blue-900 text-white'
              : 'bg-white text-muted hover:bg-slate-100'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
