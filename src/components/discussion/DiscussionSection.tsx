import { useMemo, useState } from 'react'
import type { DiscussionTargetType } from '../../data/types'
import { useAuth } from '../../hooks/useAuth'
import { useComments } from '../../hooks/useComments'
import { useServices } from '../../hooks/useServices'
import { useI18n } from '../../i18n/useI18n'
import { CommentForm } from './CommentForm'
import { CommentItem } from './CommentItem'

interface Props {
  targetType: DiscussionTargetType
  targetId: string
}

/** 논문/프로젝트 상세 페이지 하단의 토론 영역 */
export function DiscussionSection({ targetType, targetId }: Props) {
  const { discussion } = useServices()
  const { t } = useI18n()
  const { user, signIn, isDemo } = useAuth()
  const comments = useComments(targetType, targetId)
  const [actionError, setActionError] = useState('')

  // 최상위 댓글과 그 답글을 묶는다. (1단계 답글만 존재)
  const { roots, repliesByParent } = useMemo(() => {
    const map = new Map<string, typeof comments>()
    const top: typeof comments = []
    for (const c of comments) {
      if (c.parentId === null) top.push(c)
      else map.set(c.parentId, [...(map.get(c.parentId) ?? []), c])
    }
    return { roots: top, repliesByParent: map }
  }, [comments])

  async function run(action: () => Promise<unknown>) {
    setActionError('')
    try {
      await action()
    } catch (err) {
      setActionError(err instanceof Error ? err.message : t('discussion.actionFailed'))
    }
  }

  return (
    <section
      aria-labelledby="discussion-heading"
      className="mt-14 border-t-2 border-km-blue-900 pt-8"
    >
      <h2 id="discussion-heading" className="text-2xl font-bold text-km-blue-900">
        {t('discussion.title')}{' '}
        <span className="text-base font-normal text-slate-600">
          ({comments.filter((c) => !c.deleted).length})
        </span>
      </h2>

      <div className="mt-4">
        {user && user.role === 'pending' ? (
          <div className="rounded-xl border border-km-red-light bg-km-red-50 p-5 text-sm">
            {t('discussion.pending')}
          </div>
        ) : user ? (
          <CommentForm
            label={t('comment.new')}
            submitLabel={t('comment.submit')}
            onSubmit={async (body) => {
              await discussion.addComment({ targetType, targetId, parentId: null, body })
            }}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm">
            <p>{t('discussion.loginNotice')}</p>
            <button
              type="button"
              onClick={() => void signIn()}
              className="mt-3 rounded-md bg-km-blue-900 px-3 py-1.5 font-medium text-white hover:bg-km-blue-800"
            >
              {isDemo ? t('auth.demoSignIn') : t('auth.googleSignIn')}
            </button>
          </div>
        )}
      </div>

      {actionError && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      {roots.length === 0 ? (
        <p className="mt-6 text-sm text-slate-600">{t('discussion.empty')}</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {roots.map((c) => (
            <CommentItem
              key={c.id}
              comment={c}
              replies={repliesByParent.get(c.id)}
              user={user}
              onReply={(parentId, body) =>
                discussion
                  .addComment({ targetType, targetId, parentId, body })
                  .then(() => undefined)
              }
              onEdit={(id, body) => discussion.updateComment(id, body).then(() => undefined)}
              onDelete={(id) => run(() => discussion.deleteComment(id))}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
