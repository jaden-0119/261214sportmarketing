import { useState } from 'react'
import type { Comment, UserProfile } from '../../data/types'
import { formatRelativeTime } from '../../lib/date'
import { useI18n } from '../../i18n/useI18n'
import { CommentForm } from './CommentForm'

interface Props {
  comment: Comment
  replies?: Comment[]
  user: UserProfile | null
  onReply: (parentId: string, body: string) => Promise<void>
  onEdit: (id: string, body: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
  /** 답글(2단계)이면 true: 답글 버튼을 숨기고 들여쓰기 한다. */
  isReply?: boolean
}

function Avatar({ name, photoURL }: { name: string; photoURL: string | null }) {
  const { t } = useI18n()
  if (photoURL) {
    return (
      <img src={photoURL} alt={t('comment.avatarAlt', { name })} className="h-8 w-8 rounded-full" />
    )
  }
  // 이미지가 없으면 이름의 첫 글자를 보여 준다(장식이므로 스크린리더에서는 숨김).
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 items-center justify-center rounded-full bg-km-blue-900 text-sm font-semibold text-white"
    >
      {name.charAt(0)}
    </span>
  )
}

export function CommentItem({
  comment,
  replies = [],
  user,
  onReply,
  onEdit,
  onDelete,
  isReply,
}: Props) {
  const { t, lang } = useI18n()
  const [mode, setMode] = useState<'view' | 'edit' | 'reply'>('view')
  const isOwner = user !== null && user.uid === comment.authorUid && !comment.deleted
  const canReply = user !== null && !isReply && !comment.deleted

  return (
    <li className={isReply ? 'mt-3' : 'rounded-xl border border-slate-200 bg-white p-5 shadow-sm'}>
      <div className="flex items-center gap-2">
        <Avatar name={comment.authorName} photoURL={comment.authorPhotoURL} />
        <span className="text-sm font-semibold">{comment.authorName}</span>
        <time dateTime={comment.createdAt} className="text-xs text-slate-600">
          {formatRelativeTime(comment.createdAt, lang)}
        </time>
        {comment.updatedAt && !comment.deleted && (
          <span className="text-xs text-slate-600">{t('comment.edited')}</span>
        )}
      </div>

      {mode === 'edit' ? (
        <div className="mt-2">
          <CommentForm
            label={t('comment.editLabel')}
            submitLabel={t('comment.editSubmit')}
            initialValue={comment.body}
            onSubmit={async (body) => {
              await onEdit(comment.id, body)
              setMode('view')
            }}
            onCancel={() => setMode('view')}
          />
        </div>
      ) : comment.deleted ? (
        <p className="mt-2 text-sm italic text-slate-600">{t('comment.deleted')}</p>
      ) : (
        // React가 텍스트를 자동으로 이스케이프하므로 HTML이 실행되지 않는다.
        // whitespace-pre-wrap은 작성자가 입력한 줄바꿈을 그대로 보여 준다.
        <p className="mt-2 whitespace-pre-wrap break-words text-sm">{comment.body}</p>
      )}

      {mode === 'view' && (canReply || isOwner) && (
        <div className="mt-2 flex gap-3 text-sm">
          {canReply && (
            <button
              type="button"
              className="text-km-blue-900 hover:underline"
              onClick={() => setMode('reply')}
            >
              {t('comment.reply')}
            </button>
          )}
          {isOwner && (
            <>
              <button
                type="button"
                className="text-km-blue-900 hover:underline"
                onClick={() => setMode('edit')}
              >
                {t('comment.edit')}
              </button>
              <button
                type="button"
                className="text-red-700 hover:underline"
                onClick={() => {
                  if (window.confirm(t('comment.confirmDelete'))) void onDelete(comment.id)
                }}
              >
                {t('comment.delete')}
              </button>
            </>
          )}
        </div>
      )}

      {mode === 'reply' && (
        <div className="mt-3">
          <CommentForm
            label={t('comment.replyLabel', { name: comment.authorName })}
            submitLabel={t('comment.replySubmit')}
            onSubmit={async (body) => {
              await onReply(comment.id, body)
              setMode('view')
            }}
            onCancel={() => setMode('view')}
          />
        </div>
      )}

      {replies.length > 0 && (
        <ul className="mt-3 space-y-0 border-l-2 border-slate-200 pl-4">
          {replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              user={user}
              isReply
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </li>
  )
}
