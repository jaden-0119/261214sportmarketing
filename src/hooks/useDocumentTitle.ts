import { useEffect } from 'react'

const SITE_NAME = '스포츠마케팅 연구실'

/** 페이지마다 브라우저 탭 제목을 바꿔 준다(스크린리더·검색 결과에도 도움). */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  }, [title])
}
