import type { DataServices } from '../repository'

/**
 * Firebase 구현체 자리.
 *
 * 다음 단계에서 이 파일에 Firestore/Google 로그인 구현체를 만들고 `firebase` 패키지를 설치한다.
 * 지금은 VITE_DATA_SOURCE=firebase 로 실행했을 때 원인을 바로 알 수 있도록 오류만 던진다.
 * 구현할 때 따라야 할 데이터 구조는 docs/DATA_MODEL.md, 보안 규칙은 firestore.rules 참고.
 */
export function createFirebaseServices(): DataServices {
  throw new Error(
    'Firebase 데이터 소스는 아직 구현되지 않음. .env의 VITE_DATA_SOURCE를 local로 바꾸세요.',
  )
}
