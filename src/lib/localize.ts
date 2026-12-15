import type { PortfolioRepository } from '../data/repository'
import type { Project, Publication, ResearcherProfile } from '../data/types'
import type { Lang } from '../i18n/messages'

/**
 * 데이터의 i18n.en 번역을 기본 값 위에 덮어쓴다. (한국어면 원본 그대로)
 * 번역이 없는 항목은 한국어가 그대로 보이므로, 영어를 일부만 채워도 화면이 깨지지 않는다.
 */
export function localizeProfile(p: ResearcherProfile, lang: Lang): ResearcherProfile {
  return lang === 'en' ? { ...p, ...p.i18n?.en } : p
}
export function localizePublication(p: Publication, lang: Lang): Publication {
  if (lang !== 'en') return p
  // 영어로 덮어쓰기 전에 원문을 보관해 두어, 인용 복사에서 한국어판을 다시 만들 수 있게 한다.
  const ko = p.i18n?.ko ?? { title: p.title, authors: p.authors, venue: p.venue }
  return { ...p, ...p.i18n?.en, i18n: { ...p.i18n, ko } }
}
export function localizeProject(p: Project, lang: Lang): Project {
  return lang === 'en' ? { ...p, ...p.i18n?.en } : p
}

/** 어떤 데이터 소스(local/firebase)든 같은 방식으로 언어를 적용하기 위한 감싸기(decorator) */
export function localizedPortfolio(base: PortfolioRepository, lang: Lang): PortfolioRepository {
  return {
    getProfile: async () => localizeProfile(await base.getProfile(), lang),
    listPublications: async () =>
      (await base.listPublications()).map((p) => localizePublication(p, lang)),
    getPublication: async (id) => {
      const p = await base.getPublication(id)
      return p ? localizePublication(p, lang) : null
    },
    listProjects: async () => (await base.listProjects()).map((p) => localizeProject(p, lang)),
    getProject: async (id) => {
      const p = await base.getProject(id)
      return p ? localizeProject(p, lang) : null
    },
  }
}
