import { useContext } from 'react'
import { LanguageContext } from './languageContext'

export function useI18n() {
  return useContext(LanguageContext)
}
