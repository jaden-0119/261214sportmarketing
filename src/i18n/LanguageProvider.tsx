import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createT, LanguageContext } from './languageContext'
import type { Lang } from './messages'

const STORAGE_KEY = 'portfolio.lang'

function initialLang(): Lang {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === 'ko' || saved === 'en') return saved
  // 처음 방문하면 한국어가 기본이다(방문자가 직접 EN 버튼으로 바꿀 수 있음).
  return 'ko'
}

/** 선택한 언어를 기억하고(localStorage), <html lang> 값도 함께 바꿔 스크린리더가 올바르게 읽게 한다. */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((next: Lang) => {
    window.localStorage.setItem(STORAGE_KEY, next)
    setLangState(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: createT(lang) }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
