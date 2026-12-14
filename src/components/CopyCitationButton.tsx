import { useState } from 'react'

/** 인용문을 클립보드에 복사한다. 클립보드 권한이 없는 환경에서는 안내 문구를 보여 준다. */
export function CopyCitationButton({ text }: { text: string }) {
  const [message, setMessage] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage('복사되었습니다.')
    } catch {
      setMessage('자동 복사에 실패했습니다. 위 인용문을 직접 선택해 복사해 주세요.')
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => void copy()}
        className="rounded-md bg-navy-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-navy-700"
      >
        APA 7 인용 복사
      </button>
      <span role="status" className="ml-3 text-sm text-muted">
        {message}
      </span>
    </div>
  )
}
