import { initializeApp, type FirebaseApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

/**
 * Firebase 초기화. 설정값은 코드에 적지 않고 환경 변수(VITE_FIREBASE_*)에서만 읽는다.
 * (웹용 apiKey는 비밀번호가 아니며, 실제 보안은 firestore.rules가 담당한다.)
 */
export function createFirebase() {
  const env = import.meta.env
  const config = {
    apiKey: env.VITE_FIREBASE_API_KEY,
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: env.VITE_FIREBASE_PROJECT_ID,
    appId: env.VITE_FIREBASE_APP_ID,
  }
  const missing = Object.entries(config)
    .filter(([, v]) => !v)
    .map(([k]) => k)
  if (missing.length > 0) {
    throw new Error(
      `Firebase 설정이 비어 있습니다: ${missing.join(', ')}. Netlify(또는 .env.local)의 VITE_FIREBASE_* 값을 확인하세요.`,
    )
  }
  const app: FirebaseApp = initializeApp(config)
  return { app, auth: getAuth(app), db: getFirestore(app) }
}

export type FirebaseHandles = ReturnType<typeof createFirebase>
