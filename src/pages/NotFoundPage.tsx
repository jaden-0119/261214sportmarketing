import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('페이지를 찾을 수 없음')
  return (
    <div className="py-16 text-center">
      <p className="font-serif text-6xl font-bold text-gold-500">404</p>
      <h1 className="sr-only">페이지를 찾을 수 없음</h1>
      <p className="mt-2 text-muted">요청하신 페이지를 찾을 수 없습니다.</p>
      <Link to="/" className="mt-4 inline-block text-navy-700 underline">
        홈으로 돌아가기
      </Link>
    </div>
  )
}
