/**
 * 화면이 데이터에 접근하는 유일한 통로(팩토리).
 *
 * 화면 컴포넌트는 local/·firebase/ 구현체를 직접 import하지 않고 여기서 만든 services만 쓴다.
 * VITE_DATA_SOURCE 값(local | firebase, 기본 local)만 바꾸면 구현체가 교체된다.
 */
import { createFirebaseServices } from './firebase'
import { LocalAuthService } from './local/LocalAuthService'
import { LocalDiscussionRepository } from './local/LocalDiscussionRepository'
import { LocalPortfolioRepository } from './local/LocalPortfolioRepository'
import type { DataServices } from './repository'

export type DataSource = 'local' | 'firebase'

export function createServices(
  source: string = import.meta.env.VITE_DATA_SOURCE ?? 'local',
): DataServices {
  switch (source) {
    case 'firebase':
      return createFirebaseServices()
    case 'local':
    case '':
      return createLocalServices()
    default:
      throw new Error(`알 수 없는 VITE_DATA_SOURCE 값입니다: "${source}" (local 또는 firebase)`)
  }
}

function createLocalServices(): DataServices {
  const auth = new LocalAuthService()
  return {
    portfolio: new LocalPortfolioRepository(),
    discussion: new LocalDiscussionRepository(() => auth.getCurrentUser()),
    auth,
  }
}

export const services: DataServices = createServices()
