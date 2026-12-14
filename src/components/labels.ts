import type { Project, Publication } from '../data/types'
import type { MessageKey } from '../i18n/messages'

/** 유형·상태 값을 번역 사전의 키로 연결한다. 실제 문구는 t()로 가져온다. */
export const publicationTypeKey: Record<Publication['type'], MessageKey> = {
  journal: 'pubType.journal',
  conference: 'pubType.conference',
  book: 'pubType.book',
  thesis: 'pubType.thesis',
}

export const projectStatusKey: Record<Project['status'], MessageKey> = {
  ongoing: 'projStatus.ongoing',
  completed: 'projStatus.completed',
}
