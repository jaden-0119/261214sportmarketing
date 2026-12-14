import { beforeEach, describe, expect, it } from 'vitest'
import type { UserProfile } from '../types'
import { LocalDiscussionRepository } from './LocalDiscussionRepository'

function user(uid: string, role: UserProfile['role'] = 'member'): UserProfile {
  return {
    uid,
    displayName: `사용자 ${uid}`,
    email: '',
    photoURL: null,
    role,
    createdAt: '2025-01-01T00:00:00.000Z',
  }
}

describe('LocalDiscussionRepository', () => {
  let current: UserProfile | null
  let repo: LocalDiscussionRepository
  const target = { targetType: 'publication', targetId: 'p1' } as const

  beforeEach(() => {
    current = user('u1')
    repo = new LocalDiscussionRepository(() => current)
  })

  it('댓글을 추가하고 목록에서 조회한다', async () => {
    await repo.addComment({ ...target, parentId: null, body: '  첫 의견\n두 번째 줄  ' })
    const list = await repo.listComments('publication', 'p1')
    expect(list).toHaveLength(1)
    expect(list[0]?.body).toBe('첫 의견\n두 번째 줄')
    expect(list[0]?.authorName).toBe('사용자 u1')
    // 다른 대상의 댓글은 섞이지 않는다
    expect(await repo.listComments('project', 'p1')).toHaveLength(0)
  })

  it('로그인하지 않으면 작성할 수 없다', async () => {
    current = null
    await expect(repo.addComment({ ...target, parentId: null, body: 'x' })).rejects.toThrow(
      '로그인',
    )
  })

  it('본문은 1~2000자만 허용한다', async () => {
    await expect(repo.addComment({ ...target, parentId: null, body: '   ' })).rejects.toThrow()
    await expect(
      repo.addComment({ ...target, parentId: null, body: 'a'.repeat(2001) }),
    ).rejects.toThrow('2000')
    await expect(
      repo.addComment({ ...target, parentId: null, body: 'a'.repeat(2000) }),
    ).resolves.toBeDefined()
  })

  it('답글은 1단계만 허용한다', async () => {
    const root = await repo.addComment({ ...target, parentId: null, body: '원 댓글' })
    const reply = await repo.addComment({ ...target, parentId: root.id, body: '답글' })
    expect(reply.parentId).toBe(root.id)
    await expect(
      repo.addComment({ ...target, parentId: reply.id, body: '답글의 답글' }),
    ).rejects.toThrow('답글')
  })

  it('본인 댓글만 수정할 수 있다', async () => {
    const c = await repo.addComment({ ...target, parentId: null, body: '원문' })
    const edited = await repo.updateComment(c.id, '수정본')
    expect(edited.body).toBe('수정본')
    expect(edited.updatedAt).not.toBeNull()

    current = user('u2')
    await expect(repo.updateComment(c.id, '남의 글 수정')).rejects.toThrow('본인')
  })

  it('삭제는 소프트 삭제이며 본인만 할 수 있다', async () => {
    const root = await repo.addComment({ ...target, parentId: null, body: '지울 글' })
    await repo.addComment({ ...target, parentId: root.id, body: '답글' })

    current = user('u2')
    await expect(repo.deleteComment(root.id)).rejects.toThrow('본인')

    current = user('u1')
    await repo.deleteComment(root.id)
    const list = await repo.listComments('publication', 'p1')
    expect(list).toHaveLength(2) // 문서는 남고
    const deleted = list.find((c) => c.id === root.id)
    expect(deleted?.deleted).toBe(true)
    expect(deleted?.body).toBe('') // 본문은 비워진다
    await expect(repo.updateComment(root.id, '부활')).rejects.toThrow('삭제')
  })

  it('subscribeComments는 즉시·변경 시 호출되고 해제할 수 있다', async () => {
    const calls: number[] = []
    const unsubscribe = repo.subscribeComments('publication', 'p1', (list) =>
      calls.push(list.length),
    )
    await repo.addComment({ ...target, parentId: null, body: 'a' })
    unsubscribe()
    await repo.addComment({ ...target, parentId: null, body: 'b' })
    expect(calls).toEqual([0, 1])
  })

  it('pending 사용자는 작성할 수 없다', async () => {
    current = user('u3', 'pending')
    await expect(repo.addComment({ ...target, parentId: null, body: 'x' })).rejects.toThrow('승인')
  })
})
