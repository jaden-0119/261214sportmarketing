/**
 * 앱 전체에서 공유하는 데이터 타입.
 *
 * 왜 날짜를 문자열(ISO 8601)로 두는가?
 * - localStorage와 샘플 데이터는 JSON이라 Date 객체를 그대로 저장할 수 없다.
 * - 나중에 Firestore 구현체를 만들 때 Timestamp → ISO 문자열 변환을 그 구현체 안에서만 하면
 *   화면 코드는 한 줄도 고치지 않아도 된다.
 */

export type ISODateString = string

/** 논문 유형: 학술지 / 학술대회 / 저서 */
export type PublicationType = 'journal' | 'conference' | 'book' | 'thesis'

/** 색인 구분 */
export type Indexing = 'SSCI' | 'SCI' | 'SCOPUS' | 'KCI'

export interface Publication {
  id: string
  title: string
  /**
   * 저자 목록. 영문은 "성, 이름" 형식(예: "Hong, Gil-Dong")으로 쓰면
   * APA 인용 시 "Hong, G.-D."처럼 이니셜로 자동 변환된다.
   * 쉼표가 없으면(예: 한글 이름, 단체 저자) 입력한 그대로 표시된다.
   */
  authors: string[]
  year: number
  /** 학술지명 / 학술대회명 / 출판사명(저서) */
  venue: string
  volume?: string
  issue?: string
  pages?: string
  /** "10.xxxx/xxxx" 형식의 DOI. 없으면 빈 문자열 */
  doi: string
  /** 원문(PDF 등) 외부 링크. 파일 업로드는 지원하지 않는다(Cloud Storage 미사용). */
  url?: string
  abstract: string
  keywords: string[]
  type: PublicationType
  indexing: Indexing[]
  /** 홈 화면 등에 강조 표시할지 여부 */
  featured: boolean
  createdAt: ISODateString
  updatedAt: ISODateString
  /** 영어 화면용 번역. 있는 항목만 덮어쓰고, 없으면 기본(한국어) 값을 그대로 쓴다. */
  i18n?: {
    en?: Partial<Pick<Publication, 'title' | 'authors' | 'venue' | 'abstract' | 'keywords'>>
    /** 영어 화면에서 원문(한국어) 값을 되살리기 위한 보관본. 데이터에는 직접 쓰지 않고 localizePublication이 채운다. */
    ko?: Partial<Pick<Publication, 'title' | 'authors' | 'venue'>>
  }
}

export type ProjectStatus = 'ongoing' | 'completed'

export interface Project {
  id: string
  title: string
  summary: string
  status: ProjectStatus
  /** YYYY-MM 또는 YYYY-MM-DD */
  startDate: string
  /** 종료일. 진행 중이면 예정 종료일, 미정이면 빈 문자열 */
  endDate: string
  funder: string
  members: string[]
  relatedPublicationIds: string[]
  createdAt: ISODateString
  updatedAt: ISODateString
  /** 영어 화면용 번역 (Publication.i18n과 같은 방식) */
  i18n?: { en?: Partial<Pick<Project, 'title' | 'summary' | 'funder' | 'members'>> }
}

/** 약력(CV)의 한 항목. detail은 학위논문 제목처럼 아래 줄에 작게 붙이는 설명 */
export interface CvEntry {
  text: string
  detail?: string
}

/** 약력의 소항목 묶음 (예: 자격 중 "태권도 및 무도"). heading이 없으면 제목 없이 나열 */
export interface CvGroup {
  heading?: string
  entries: CvEntry[]
}

export interface CvSection {
  id: string
  title: string
  groups: CvGroup[]
}

/** 교수(연구 책임자) 프로필. Firestore의 profile/main 문서에 해당한다. */
export interface ResearcherProfile {
  name: string
  title: string
  affiliation: string
  bio: string
  interests: string[]
  email: string
  /** 프로필 사진 경로. 비어 있으면 이니셜 자리표시자를 보여준다. */
  photoURL: string
  links: {
    scholar: string
    orcid: string
    website: string
  }
  /** 연구 분야 표(분야명 + 주요 연구 내용) */
  researchAreas?: { field: string; topics: string }[]
  /** 연구자 소개 본문 단락들(연구실 소개 페이지에 표시) */
  intro?: string[]
  lab: {
    name: string
    description: string
    /** 연구실 이름 아래에 보여 줄 영문명·약어 등 */
    subtitle?: string
    /** description 뒤에 이어지는 본문 단락들 */
    paragraphs?: string[]
    /** 한 줄 슬로건(예: Research Philosophy) */
    philosophy?: string
    address: string
    phone?: string
    fax?: string
    /** 연구실 구성원·모집 안내 등 자유 서술 */
    notes: string[]
  }
  /** 학력·경력·수상·자격 등 약력(CV). 영어 화면용은 i18n.en.cv에 통째로 넣는다. */
  cv?: CvSection[]
  /** 영어 화면용 번역. 있는 항목만 덮어쓴다(lab, cv는 통째로 교체). */
  i18n?: { en?: Partial<Omit<ResearcherProfile, 'i18n'>> }
}

export type DiscussionTargetType = 'publication' | 'project'

export interface Comment {
  id: string
  targetType: DiscussionTargetType
  targetId: string
  /** 최상위 댓글이면 null, 답글이면 부모 댓글 id. 답글의 답글은 허용하지 않는다. */
  parentId: string | null
  /** 일반 텍스트. 소프트 삭제되면 빈 문자열이 된다. */
  body: string
  authorUid: string
  authorName: string
  authorPhotoURL: string | null
  createdAt: ISODateString
  updatedAt: ISODateString | null
  deleted: boolean
}

export type UserRole = 'pending' | 'member' | 'admin'

/** 로그인한 사용자 정보. Firestore의 users/{uid} 문서에 해당한다. */
export interface UserProfile {
  uid: string
  displayName: string
  email: string
  photoURL: string | null
  role: UserRole
  affiliation?: string
  createdAt: ISODateString
}

/** 새 댓글 작성 시 화면이 넘기는 값. 작성자 정보는 저장소가 로그인 정보에서 채운다. */
export interface NewCommentInput {
  targetType: DiscussionTargetType
  targetId: string
  parentId: string | null
  body: string
}
