import { validateCommentBody } from '../../lib/commentRules'
import type { DiscussionRepository, Unsubscribe } from '../repository'
import type { Comment, DiscussionTargetType, NewCommentInput, UserProfile } from '../types'

const STORAGE_KEY = 'portfolio.comments'

function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto
    ? crypto.randomUUID()
    : `c-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

/**
 * localStorage 기반 토론 저장소 (이 브라우저에서만 보이는 데모용).
 *
 * 규칙(로그인 필요, 1단계 답글, 본인만 수정/삭제, 소프트 삭제)을 저장소 안에서도 검사한다.
 * 화면에서 막는 것만으로는 부족하고, Firebase 전환 후에는 firestore.rules가 같은 역할을 하기 때문이다.
 */
export class LocalDiscussionRepository implements DiscussionRepository {
  private listeners = new Set<() => void>()

  private readonly getUser: () => UserProfile | null
  private readonly storage: Storage

  /**
   * @param getUser 현재 로그인 사용자를 돌려주는 함수(AuthService.getCurrentUser)
   * @param storage 테스트에서 가짜 저장소를 넣을 수 있도록 주입 가능하게 함
   */
  constructor(getUser: () => UserProfile | null, storage: Storage = window.localStorage) {
    this.getUser = getUser
    this.storage = storage
    // 다른 탭에서 댓글이 바뀐 경우에도 실시간처럼 반영한다.
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) this.notify()
    })
  }

  async listComments(targetType: DiscussionTargetType, targetId: string): Promise<Comment[]> {
    return this.query(targetType, targetId)
  }

  async addComment(input: NewCommentInput): Promise<Comment> {
    const user = this.requireWriter()
    const body = validateCommentBody(input.body)
    const all = this.readAll()

    if (input.parentId !== null) {
      const parent = all.find((c) => c.id === input.parentId)
      if (!parent) throw new Error('답글을 달 댓글을 찾을 수 없습니다.')
      // 1단계 답글만 허용: 부모가 이미 답글이면 거부
      if (parent.parentId !== null) throw new Error('답글에는 다시 답글을 달 수 없습니다.')
      if (parent.deleted) throw new Error('삭제된 댓글에는 답글을 달 수 없습니다.')
      if (parent.targetType !== input.targetType || parent.targetId !== input.targetId) {
        throw new Error('다른 글의 댓글에는 답글을 달 수 없습니다.')
      }
    }

    const comment: Comment = {
      id: newId(),
      targetType: input.targetType,
      targetId: input.targetId,
      parentId: input.parentId,
      body,
      authorUid: user.uid,
      authorName: user.displayName,
      authorPhotoURL: user.photoURL,
      createdAt: new Date().toISOString(),
      updatedAt: null,
      deleted: false,
    }
    this.writeAll([...all, comment])
    return comment
  }

  async updateComment(id: string, body: string): Promise<Comment> {
    const user = this.requireWriter()
    const text = validateCommentBody(body)
    const all = this.readAll()
    const target = this.requireOwn(all, id, user)
    if (target.deleted) throw new Error('삭제된 댓글은 수정할 수 없습니다.')

    const updated: Comment = { ...target, body: text, updatedAt: new Date().toISOString() }
    this.writeAll(all.map((c) => (c.id === id ? updated : c)))
    return updated
  }

  async deleteComment(id: string): Promise<void> {
    const user = this.requireWriter()
    const all = this.readAll()
    const target = this.requireOwn(all, id, user)

    // 소프트 삭제: 답글 흐름이 끊기지 않도록 문서는 남기고 본문만 비운다.
    const updated: Comment = {
      ...target,
      body: '',
      deleted: true,
      updatedAt: new Date().toISOString(),
    }
    this.writeAll(all.map((c) => (c.id === id ? updated : c)))
  }

  subscribeComments(
    targetType: DiscussionTargetType,
    targetId: string,
    callback: (comments: Comment[]) => void,
  ): Unsubscribe {
    const listener = () => callback(this.query(targetType, targetId))
    this.listeners.add(listener)
    listener()
    return () => {
      this.listeners.delete(listener)
    }
  }

  // ---- 내부 도우미 ----

  private query(targetType: DiscussionTargetType, targetId: string): Comment[] {
    return this.readAll()
      .filter((c) => c.targetType === targetType && c.targetId === targetId)
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
  }

  private requireWriter(): UserProfile {
    const user = this.getUser()
    if (!user) throw new Error('로그인 후 이용할 수 있습니다.')
    if (user.role === 'pending') throw new Error('관리자 승인 후 토론에 참여할 수 있습니다.')
    return user
  }

  private requireOwn(all: Comment[], id: string, user: UserProfile): Comment {
    const target = all.find((c) => c.id === id)
    if (!target) throw new Error('댓글을 찾을 수 없습니다.')
    if (target.authorUid !== user.uid)
      throw new Error('본인이 작성한 댓글만 수정·삭제할 수 있습니다.')
    return target
  }

  private readAll(): Comment[] {
    try {
      const raw = this.storage.getItem(STORAGE_KEY)
      const parsed: unknown = raw ? JSON.parse(raw) : []
      return Array.isArray(parsed) ? (parsed as Comment[]) : []
    } catch {
      // 저장된 값이 깨진 경우 앱이 멈추지 않도록 빈 목록으로 취급한다.
      return []
    }
  }

  private writeAll(comments: Comment[]) {
    this.storage.setItem(STORAGE_KEY, JSON.stringify(comments))
    this.notify()
  }

  private notify() {
    this.listeners.forEach((listener) => listener())
  }
}
