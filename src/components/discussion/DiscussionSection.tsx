import { useMemo, useState } from 'react'
import type { DiscussionTargetType } from '../../data/types'
import { useAuth } from '../../hooks/useAuth'
import { useComments } from '../../hooks/useComments'
import { useServices } from '../../hooks/useServices'
import { CommentForm } from './CommentForm'
import { CommentItem } from './CommentItem'

interface Props {
  targetType: DiscussionTargetType
  targetId: string
}

/** 논문/프로젝트 상세 페이지 하단의 토론 영역 */
export function DiscussionSection({ targetType, targetId }: Props) {
  const { discussion } = useServices()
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
      setActionError(err instanceof Error ? err.message : '처리하지 못했습니다.')
    }
  }

  return (
    <section aria-labelledby="discussion-heading" className="mt-14 border-t-2 border-navy-900 pt-8">
      <h2 id="discussion-heading" className="text-2xl font-bold text-navy-900">
        토론{' '}
        <span className="text-base font-normal text-slate-600">
          ({comments.filter((c) => !c.deleted).length})
        </span>
      </h2>

      <div className="mt-4">
        {user && user.role === 'pending' ? (
          <div className="rounded-xl border border-gold-400 bg-gold-100 p-5 text-sm">
            승인 대기 중입니다. 관리자가 승인하면 토론에 참여할 수 있습니다.
          </div>
        ) : user ? (
          <CommentForm
            label="의견 남기기"
            submitLabel="댓글 등록"
            onSubmit={async (body) => {
              await discussion.addComment({ targetType, targetId, parentId: null, body })
            }}
          />
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm">
            <p>로그인 후 참여할 수 있습니다.</p>
            <button
              type="button"
              onClick={() => void signIn()}
              className="mt-3 rounded-md bg-navy-900 px-3 py-1.5 font-medium text-white hover:bg-navy-700"
            >
              {isDemo ? '데모 사용자로 로그인' : '로그인'}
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
        <p className="mt-6 text-sm text-slate-600">아직 의견이 없습니다.</p>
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
