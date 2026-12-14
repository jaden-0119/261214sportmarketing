import type { ResearcherProfile } from '../../types'

/**
 * 교수 프로필 샘플.
 * 실제 정보로 바꾸려면 아래 값을 직접 수정하세요. (이 파일은 화면에 보이는 문구만 담고 있습니다.)
 * 이메일·링크는 예시 값이므로 반드시 본인 것으로 교체해야 합니다.
 */
export const profile: ResearcherProfile = {
  name: '홍길동 (샘플)',
  title: '교수',
  affiliation: '○○대학교 스포츠마케팅학과',
  bio: '스포츠 소비자 행동, 스포츠 스폰서십, 팬 참여 전략을 연구합니다. 이 문구는 샘플이므로 본인의 연구 소개로 바꿔 주세요.',
  interests: ['스포츠 소비자 행동', '스포츠 스폰서십', '팬 참여', '이스포츠', '지역 연고 마케팅'],
  email: 'sample@example.com',
  photoURL: '',
  links: {
    scholar: 'https://scholar.google.com/',
    orcid: 'https://orcid.org/',
    website: '',
  },
  lab: {
    name: '스포츠마케팅 연구실 (샘플)',
    description:
      '스포츠 산업의 마케팅 현상을 데이터에 기반해 분석하는 연구실입니다. 이 소개문은 샘플이므로 실제 연구실 설명으로 바꿔 주세요.',
    address: '○○대학교 ○○관 000호 (샘플 주소)',
    notes: [
      '대학원생 및 연구 협력 문의는 이메일로 보내 주세요.',
      '정기 연구 세미나: 매주 목요일 오후 (샘플)',
    ],
  },
}
