import type { DataServices } from '../repository'
import { createFirebase } from './firebaseApp'
import { FirebaseAuthService } from './FirebaseAuthService'
import { FirebaseDiscussionRepository } from './FirebaseDiscussionRepository'
import { FirebasePortfolioRepository } from './FirebasePortfolioRepository'

/**
 * Firebase(Spark 요금제) 구현체 묶음: Firestore + Google 로그인만 사용한다.
 * 데이터 구조는 docs/DATA_MODEL.md, 보안 규칙은 firestore.rules 참고.
 */
export function createFirebaseServices(): DataServices {
  const { auth, db } = createFirebase()
  const authService = new FirebaseAuthService(auth, db)
  return {
    portfolio: new FirebasePortfolioRepository(db),
    discussion: new FirebaseDiscussionRepository(db, () => authService.getCurrentUser()),
    auth: authService,
  }
}
