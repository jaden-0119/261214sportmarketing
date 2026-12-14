import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type DocumentData,
  type Firestore,
  type QueryDocumentSnapshot,
  type Timestamp,
} from 'firebase/firestore'
import { validateCommentBody } from '../../lib/commentRules'
import type { DiscussionRepository, Unsubscribe } from '../repository'
import type { Comment, DiscussionTargetType, NewCommentInput, UserProfile } from '../types'

function iso(value: unknown): string {
  return value && typeof (value as Timestamp).toDate === 'function'
    ? (value as Timestamp).toDate().toISOString()
    : new Date().toISOString()
}

function toComment(snap: QueryDocumentSnapshot<DocumentData>): Comment {
  // 방금 쓴 댓글은 서버 시각이 아직 없으므로 'estimate'로 임시 시각을 쓴다.
  const d = snap.data({ serverTimestamps: 'estimate' })
  return {
    id: snap.id,
    targetType: d.targetType,
    targetId: d.targetId,
    parentId: d.parentId ?? null,
    body: d.body ?? '',
    authorUid: d.authorUid,
    authorName: d.authorName,
    authorPhotoURL: d.authorPhotoURL ?? null,
    createdAt: iso(d.createdAt),
    updatedAt: d.updatedAt ? iso(d.updatedAt) : null,
    deleted: d.deleted === true,
  }
}

/** Firestore comments 컬렉션 구현. 조회에는 복합 색인(targetType, targetId, createdAt)이 필요하다. */
export class FirebaseDiscussionRepository implements DiscussionRepository {
  private readonly db: Firestore
  private readonly getUser: () => UserProfile | null

  constructor(db: Firestore, getUser: () => UserProfile | null) {
    this.db = db
    this.getUser = getUser
  }

  private commentsQuery(targetType: DiscussionTargetType, targetId: string) {
    return query(
      collection(this.db, 'comments'),
      where('targetType', '==', targetType),
      where('targetId', '==', targetId),
      orderBy('createdAt', 'asc'),
    )
  }

  async listComments(targetType: DiscussionTargetType, targetId: string): Promise<Comment[]> {
    const snap = await getDocs(this.commentsQuery(targetType, targetId))
    return snap.docs.map(toComment)
  }

  async addComment(input: NewCommentInput): Promise<Comment> {
    const user = this.requireWriter()
    const body = validateCommentBody(input.body)

    if (input.parentId !== null) {
      const parent = await getDoc(doc(this.db, 'comments', input.parentId))
      const p = parent.data()
      if (!p) throw new Error('답글을 달 댓글을 찾을 수 없습니다.')
      if (p.parentId) throw new Error('답글에는 다시 답글을 달 수 없습니다.')
      if (p.deleted) throw new Error('삭제된 댓글에는 답글을 달 수 없습니다.')
    }

    const ref = await addDoc(collection(this.db, 'comments'), {
      targetType: input.targetType,
      targetId: input.targetId,
      parentId: input.parentId,
      body,
      authorUid: user.uid,
      authorName: user.displayName,
      authorPhotoURL: user.photoURL,
      createdAt: serverTimestamp(),
      updatedAt: null,
      deleted: false,
    })
    return {
      id: ref.id,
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
  }

  async updateComment(id: string, body: string): Promise<Comment> {
    this.requireWriter()
    const text = validateCommentBody(body)
    const ref = doc(this.db, 'comments', id)
    await updateDoc(ref, { body: text, updatedAt: serverTimestamp() })
    const snap = await getDoc(ref)
    return toComment(snap as QueryDocumentSnapshot<DocumentData>)
  }

  async deleteComment(id: string): Promise<void> {
    this.requireWriter()
    // 소프트 삭제: 규칙상 일반 사용자는 문서를 지울 수 없고 deleted=true로만 바꿀 수 있다.
    await updateDoc(doc(this.db, 'comments', id), {
      body: '',
      deleted: true,
      updatedAt: serverTimestamp(),
    })
  }

  subscribeComments(
    targetType: DiscussionTargetType,
    targetId: string,
    callback: (comments: Comment[]) => void,
  ): Unsubscribe {
    return onSnapshot(
      this.commentsQuery(targetType, targetId),
      (snap) => callback(snap.docs.map(toComment)),
      (err) => {
        // 가장 흔한 원인: 복합 색인 미생성. 콘솔 오류의 링크로 색인을 만들 수 있다.
        console.error('댓글을 불러오지 못했습니다.', err)
        callback([])
      },
    )
  }

  private requireWriter(): UserProfile {
    const user = this.getUser()
    if (!user) throw new Error('로그인 후 이용할 수 있습니다.')
    if (user.role === 'pending') throw new Error('관리자 승인 후 토론에 참여할 수 있습니다.')
    return user
  }
}
