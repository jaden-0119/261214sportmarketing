import type { AuthService, Unsubscribe } from '../repository'
import type { UserProfile } from '../types'

const STORAGE_KEY = 'portfolio.demoUser'

/** 데모 사용자. 실제 계정이 아니며 개인정보를 담지 않는다. */
const DEMO_USER: UserProfile = {
  uid: 'demo-user-1',
  displayName: '데모 사용자',
  email: 'demo@example.com',
  photoURL: null,
  // 실제 서비스에서는 교수 승인 후 'member'가 된다. 데모에서는 바로 작성할 수 있게 member로 둔다.
  role: 'member',
  affiliation: '데모 대학교',
  createdAt: '2025-01-01T00:00:00.000Z',
}

/** "데모 사용자로 로그인" 용 가짜 인증. 실제 인증이 아니며 브라우저에 로그인 여부만 기억한다. */
export class LocalAuthService implements AuthService {
  readonly isDemo = true
  private listeners = new Set<(user: UserProfile | null) => void>()

  private readonly storage: Storage

  constructor(storage: Storage = window.localStorage) {
    this.storage = storage
  }

  getCurrentUser(): UserProfile | null {
    return this.storage.getItem(STORAGE_KEY) === 'signed-in' ? { ...DEMO_USER } : null
  }

  async signIn(): Promise<UserProfile> {
    this.storage.setItem(STORAGE_KEY, 'signed-in')
    this.emit()
    return { ...DEMO_USER }
  }

  async signOut(): Promise<void> {
    this.storage.removeItem(STORAGE_KEY)
    this.emit()
  }

  onAuthChange(callback: (user: UserProfile | null) => void): Unsubscribe {
    this.listeners.add(callback)
    callback(this.getCurrentUser())
    return () => {
      this.listeners.delete(callback)
    }
  }

  private emit() {
    const user = this.getCurrentUser()
    this.listeners.forEach((listener) => listener(user))
  }
}
