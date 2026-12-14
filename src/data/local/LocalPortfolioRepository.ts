import type { PortfolioRepository } from '../repository'
import type { Project, Publication, ResearcherProfile } from '../types'
import { profile } from './seed/profile'
import { projects } from './seed/projects'
import { publications } from './seed/publications'

/**
 * 샘플 데이터 파일을 읽는 구현체.
 * 실제 서버처럼 비동기(Promise)로 응답하게 만들어 두면, 나중에 Firestore로 바꿀 때
 * 화면의 로딩 처리 코드를 그대로 쓸 수 있다.
 */
export class LocalPortfolioRepository implements PortfolioRepository {
  async getProfile(): Promise<ResearcherProfile> {
    return structuredClone(profile)
  }

  async listPublications(): Promise<Publication[]> {
    // 원본 배열이 화면에서 실수로 바뀌지 않도록 복사본을 정렬해서 돌려준다.
    return structuredClone(publications).sort((a, b) => b.year - a.year)
  }

  async getPublication(id: string): Promise<Publication | null> {
    const found = publications.find((p) => p.id === id)
    return found ? structuredClone(found) : null
  }

  async listProjects(): Promise<Project[]> {
    // 진행 중 과제를 먼저, 그다음 시작일 최신순
    return structuredClone(projects).sort((a, b) => {
      if (a.status !== b.status) return a.status === 'ongoing' ? -1 : 1
      return b.startDate.localeCompare(a.startDate)
    })
  }

  async getProject(id: string): Promise<Project | null> {
    const found = projects.find((p) => p.id === id)
    return found ? structuredClone(found) : null
  }
}
