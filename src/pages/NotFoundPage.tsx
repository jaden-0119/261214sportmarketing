import { Link } from 'react-router'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('페이지를 찾을 수 없음')
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="mt-2 text-slate-700">요청하신 페이지를 찾을 수 없습니다.</p>
      <Link to="/" className="mt-4 inline-block text-blue-800 underline">
        홈으로 돌아가기
      </Link>
    </div>
  )
}
