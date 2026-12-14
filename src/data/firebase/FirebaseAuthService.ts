import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type Auth,
  type User,
} from 'firebase/auth'
import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  type Firestore,
  type Timestamp,
} from 'firebase/firestore'
import type { AuthService, Unsubscribe } from '../repository'
import type { UserProfile, UserRole } from '../types'

function toIso(value: unknown): string {
  return value && typeof (value as Timestamp).toDate === 'function'
    ? (value as Timestamp).toDate().toISOString()
    : new Date().toISOString()
}

/**
 * Google 로그인 + users/{uid} 문서 연동.
 * 첫 로그인 시 role 'pending'으로 문서를 만들고, 관리자가 'member'로 바꿔야 댓글을 쓸 수 있다.
 * users 문서를 실시간 구독하므로, 승인되면 새로고침 없이 바로 반영된다.
 */
export class FirebaseAuthService implements AuthService {
  readonly isDemo = false
  private current: UserProfile | null = null
  private listeners = new Set<(user: UserProfile | null) => void>()
  private stopUserDoc: Unsubscribe | null = null
  private readonly auth: Auth
  private readonly db: Firestore

  constructor(auth: Auth, db: Firestore) {
    this.auth = auth
    this.db = db
    onAuthStateChanged(auth, (user) => void this.handleAuthChange(user))
  }

  getCurrentUser(): UserProfile | null {
    return this.current
  }

  async signIn(): Promise<UserProfile> {
    await signInWithPopup(this.auth, new GoogleAuthProvider())
    // 프로필 문서가 준비되면 handleAuthChange가 current를 채운다.
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        off()
        reject(new Error('로그인 정보를 불러오지 못했습니다.'))
      }, 10000)
      const off = this.onAuthChange((user) => {
        if (user) {
          clearTimeout(timer)
          off()
          resolve(user)
        }
      })
    })
  }

  async signOut(): Promise<void> {
    await firebaseSignOut(this.auth)
  }

  onAuthChange(callback: (user: UserProfile | null) => void): Unsubscribe {
    this.listeners.add(callback)
    callback(this.current)
    return () => {
      this.listeners.delete(callback)
    }
  }

  private emit(user: UserProfile | null) {
    this.current = user
    this.listeners.forEach((l) => l(user))
  }

  private async handleAuthChange(user: User | null) {
    this.stopUserDoc?.()
    this.stopUserDoc = null
    if (!user) {
      this.emit(null)
      return
    }
    const ref = doc(this.db, 'users', user.uid)
    try {
      const snap = await getDoc(ref)
      if (!snap.exists()) {
        // 규칙상 본인 문서는 role 'pending'으로만 만들 수 있다.
        await setDoc(ref, {
          displayName: user.displayName ?? '이름 없음',
          email: user.email ?? '',
          photoURL: user.photoURL ?? null,
          role: 'pending',
          createdAt: serverTimestamp(),
        })
      }
    } catch (err) {
      console.error('사용자 문서를 준비하지 못했습니다.', err)
    }
    this.stopUserDoc = onSnapshot(
      ref,
      (snap) => {
        const d = snap.data({ serverTimestamps: 'estimate' })
        this.emit({
          uid: user.uid,
          displayName: d?.displayName ?? user.displayName ?? '이름 없음',
          email: d?.email ?? user.email ?? '',
          photoURL: d?.photoURL ?? user.photoURL ?? null,
          role: (d?.role as UserRole | undefined) ?? 'pending',
          affiliation: d?.affiliation,
          createdAt: toIso(d?.createdAt),
        })
      },
      (err) => console.error('사용자 정보를 읽지 못했습니다.', err),
    )
  }
}
