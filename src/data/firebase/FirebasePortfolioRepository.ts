import {
  collection,
  doc,
  getDoc,
  getDocs,
  type DocumentData,
  type Firestore,
} from 'firebase/firestore'
import type { PortfolioRepository } from '../repository'
import type { Project, Publication, ResearcherProfile } from '../types'
import { LocalPortfolioRepository } from '../local/LocalPortfolioRepository'

function iso(value: unknown): string {
  return value && typeof (value as { toDate?: unknown }).toDate === 'function'
    ? (value as { toDate: () => Date }).toDate().toISOString()
    : typeof value === 'string'
      ? value
      : ''
}

/**
 * Firestore에서 프로필·논문·프로젝트를 읽는다.
 * 컬렉션이 아직 비어 있으면 샘플 데이터(seed)로 대체해, 데이터를 입력하기 전에도 사이트가 비어 보이지 않게 한다.
 * 실제 데이터를 Firestore에 넣으면 자동으로 그쪽이 우선한다.
 */
export class FirebasePortfolioRepository implements PortfolioRepository {
  private readonly db: Firestore
  private readonly fallback = new LocalPortfolioRepository()

  constructor(db: Firestore) {
    this.db = db
  }

  async getProfile(): Promise<ResearcherProfile> {
    const snap = await getDoc(doc(this.db, 'profile', 'main'))
    if (!snap.exists()) return this.fallback.getProfile()
    const base = await this.fallback.getProfile()
    // 빠진 필드(연구실 소개 등)는 샘플 값으로 채운다.
    return { ...base, ...(snap.data() as Partial<ResearcherProfile>) }
  }

  async listPublications(): Promise<Publication[]> {
    const snap = await getDocs(collection(this.db, 'publications'))
    if (snap.empty) return this.fallback.listPublications()
    return snap.docs.map((d) => this.toPublication(d.id, d.data())).sort((a, b) => b.year - a.year)
  }

  async getPublication(id: string): Promise<Publication | null> {
    const snap = await getDoc(doc(this.db, 'publications', id))
    if (snap.exists()) return this.toPublication(snap.id, snap.data())
    return this.fallback.getPublication(id)
  }

  async listProjects(): Promise<Project[]> {
    const snap = await getDocs(collection(this.db, 'projects'))
    if (snap.empty) return this.fallback.listProjects()
    return snap.docs
      .map((d) => this.toProject(d.id, d.data()))
      .sort((a, b) =>
        a.status !== b.status
          ? a.status === 'ongoing'
            ? -1
            : 1
          : b.startDate.localeCompare(a.startDate),
      )
  }

  async getProject(id: string): Promise<Project | null> {
    const snap = await getDoc(doc(this.db, 'projects', id))
    if (snap.exists()) return this.toProject(snap.id, snap.data())
    return this.fallback.getProject(id)
  }

  private toPublication(id: string, d: DocumentData): Publication {
    return {
      id,
      title: d.title ?? '',
      authors: d.authors ?? [],
      year: d.year ?? 0,
      venue: d.venue ?? '',
      volume: d.volume,
      issue: d.issue,
      pages: d.pages,
      doi: d.doi ?? '',
      url: d.url,
      abstract: d.abstract ?? '',
      keywords: d.keywords ?? [],
      type: d.type ?? 'journal',
      indexing: d.indexing ?? [],
      featured: d.featured === true,
      createdAt: iso(d.createdAt),
      updatedAt: iso(d.updatedAt),
    }
  }

  private toProject(id: string, d: DocumentData): Project {
    return {
      id,
      title: d.title ?? '',
      summary: d.summary ?? '',
      status: d.status ?? 'ongoing',
      startDate: d.startDate ?? '',
      endDate: d.endDate ?? '',
      funder: d.funder ?? '',
      members: d.members ?? [],
      relatedPublicationIds: d.relatedPublicationIds ?? [],
      createdAt: iso(d.createdAt),
      updatedAt: iso(d.updatedAt),
    }
  }
}
