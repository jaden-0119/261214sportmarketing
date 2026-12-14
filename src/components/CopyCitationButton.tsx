import { useState } from 'react'
import { useI18n } from '../i18n/useI18n'

/** 인용문을 클립보드에 복사한다. 클립보드 권한이 없는 환경에서는 안내 문구를 보여 준다. */
export function CopyCitationButton({ text, label }: { text: string; label?: string }) {
  const { t } = useI18n()
  const [message, setMessage] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setMessage(t('copy.done'))
    } catch {
      setMessage(t('copy.fail'))
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => void copy()}
        className="rounded-md bg-km-blue-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-km-blue-800"
      >
        {label ?? t('copy.button', { style: 'APA 7' })}
      </button>
      <span role="status" className="ml-3 text-sm text-muted">
        {message}
      </span>
    </div>
  )
}
