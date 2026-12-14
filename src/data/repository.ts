/**
 * 데이터 접근 "약속(인터페이스)".
 *
 * 화면 컴포넌트는 이 인터페이스만 알고, 실제로 데이터가 샘플 파일에서 오는지
 * Firestore에서 오는지는 모른다. 그래서 나중에 Firebase 구현체를 추가해도
 * 화면 코드를 바꿀 필요가 없다.
 */
import type {
  Comment,
  DiscussionTargetType,
  NewCommentInput,
  Project,
  Publication,
  ResearcherProfile,
  UserProfile,
} from './types'

export interface PortfolioRepository {
  /** 홈·소개 페이지용 교수 프로필 (Firestore: profile/main) */
  getProfile(): Promise<ResearcherProfile>
  /** 연도 내림차순으로 정렬된 논문 목록 */
  listPublications(): Promise<Publication[]>
  /** 없으면 null */
  getPublication(id: string): Promise<Publication | null>
  listProjects(): Promise<Project[]>
  getProject(id: string): Promise<Project | null>
}

export type Unsubscribe = () => void

export interface DiscussionRepository {
  /** 작성 시각 오름차순. 소프트 삭제된 댓글도 포함한다(답글 흐름 유지를 위해). */
  listComments(targetType: DiscussionTargetType, targetId: string): Promise<Comment[]>
  addComment(input: NewCommentInput): Promise<Comment>
  /** 본인 댓글만 수정 가능 */
  updateComment(id: string, body: string): Promise<Comment>
  /** 소프트 삭제: deleted=true, body는 비운다. 본인 댓글만 가능 */
  deleteComment(id: string): Promise<void>
  /**
   * 실시간 구독. 구독 즉시 현재 목록으로 한 번 호출되고, 이후 변경될 때마다 호출된다
   * (Firestore onSnapshot과 같은 동작). 반환된 함수를 호출하면 구독이 해제된다.
   */
  subscribeComments(
    targetType: DiscussionTargetType,
    targetId: string,
    callback: (comments: Comment[]) => void,
  ): Unsubscribe
}

export interface AuthService {
  /** true면 실제 인증이 아닌 데모 로그인이다. 화면에 경고 문구를 띄우는 데 쓴다. */
  readonly isDemo: boolean
  getCurrentUser(): UserProfile | null
  signIn(): Promise<UserProfile>
  signOut(): Promise<void>
  /** 구독 즉시 현재 사용자로 한 번 호출된다. */
  onAuthChange(callback: (user: UserProfile | null) => void): Unsubscribe
}

/** 화면이 사용하는 서비스 묶음 */
export interface DataServices {
  portfolio: PortfolioRepository
  discussion: DiscussionRepository
  auth: AuthService
}
