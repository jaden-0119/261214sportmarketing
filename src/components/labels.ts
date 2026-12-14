import type { Publication, Project } from '../data/types'

export const publicationTypeLabel: Record<Publication['type'], string> = {
  journal: '학술지',
  conference: '학술대회',
  book: '저서',
}

export const projectStatusLabel: Record<Project['status'], string> = {
  ongoing: '진행 중',
  completed: '완료',
}
