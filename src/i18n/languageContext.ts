import { createContext } from 'react'
import { messages, type Lang, type MessageKey } from './messages'

export type TFunction = (key: MessageKey, params?: Record<string, string | number>) => string

export interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  t: TFunction
}

export function createT(lang: Lang): TFunction {
  return (key, params) => {
    let text: string = messages[lang][key]
    if (params) {
      for (const [name, value] of Object.entries(params)) {
        text = text.replaceAll(`{${name}}`, String(value))
      }
    }
    return text
  }
}

/** Provider 없이 렌더링되는 경우(테스트 등)에는 한국어 기본값을 쓴다. */
export const LanguageContext = createContext<I18nValue>({
  lang: 'ko',
  setLang: () => {},
  t: createT('ko'),
})
