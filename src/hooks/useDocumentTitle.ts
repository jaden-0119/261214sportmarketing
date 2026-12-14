import { useEffect } from 'react'
import { useI18n } from '../i18n/useI18n'

/** 페이지마다 브라우저 탭 제목을 바꿔 준다(스크린리더·검색 결과에도 도움). */
export function useDocumentTitle(title?: string) {
  const { t } = useI18n()
  const site = t('brand')
  useEffect(() => {
    document.title = title ? `${title} | ${site}` : site
  }, [title, site])
}
