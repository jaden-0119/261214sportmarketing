import { useId, useState } from 'react'
import { COMMENT_MAX_LENGTH } from '../../lib/commentRules'

interface Props {
  label: string
  submitLabel: string
  initialValue?: string
  /** 성공하면 입력창을 비운다. 실패(오류를 던짐)하면 입력 내용을 유지하고 오류를 보여 준다. */
  onSubmit: (body: string) => Promise<void>
  onCancel?: () => void
}

export function CommentForm({ label, submitLabel, initialValue = '', onSubmit, onCancel }: Props) {
  const id = useId()
  const [body, setBody] = useState(initialValue)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onSubmit(body)
      setBody('')
    } catch (err) {
      setError(err instanceof Error ? err.message : '저장하지 못했습니다.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <textarea
        id={id}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        maxLength={COMMENT_MAX_LENGTH}
        rows={4}
        className="w-full rounded-md border border-slate-300 p-2 text-sm"
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          disabled={busy || body.trim().length === 0}
          className="rounded-md bg-navy-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-navy-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100"
          >
            취소
          </button>
        )}
        <span className="ml-auto text-xs text-slate-600">
          {body.length} / {COMMENT_MAX_LENGTH}자
        </span>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      )}
    </form>
  )
}
