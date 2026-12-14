import { useEffect, useState } from 'react'
import type { Comment, DiscussionTargetType } from '../data/types'
import { useServices } from './useServices'

/** 댓글 목록을 실시간 구독한다. 구독 해제는 컴포넌트가 사라질 때 자동으로 한다. */
export function useComments(targetType: DiscussionTargetType, targetId: string) {
  const { discussion } = useServices()
  const [comments, setComments] = useState<Comment[]>([])

  useEffect(
    () => discussion.subscribeComments(targetType, targetId, setComments),
    [discussion, targetType, targetId],
  )

  return comments
}
