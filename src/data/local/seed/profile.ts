import type { ResearcherProfile } from '../../types'
import { cvEn, cvKo } from './cv'

/**
 * 교수 프로필.
 * 이름·소속·직위·이메일·사진·Scholar/ORCID 링크는 실제 정보이고, 소개문은 임시 값입니다.
 * 영어 화면에 보이는 내용은 아래 i18n.en 안에 있습니다. (영문 이름 표기는 확인 후 수정하세요.)
 */
export const profile: ResearcherProfile = {
  name: '정권혁',
  title: '조교수',
  affiliation: '계명대학교 스포츠마케팅학과',
  bio: '스포츠 소비자의 심리와 행동을 연구합니다. 이 소개 문구는 임시 문구이므로 실제 연구 소개로 바꿔 주세요.',
  interests: [
    '스포츠 소비심리',
    '스포츠 소비자 행동',
    '스포츠 스폰서십',
    '팬 참여',
    '스포츠 마케팅',
  ],
  email: 'jadenjeong@kmu.ac.kr',
  photoURL: '/profile.jpg',
  links: {
    scholar: 'https://scholar.google.com/citations?user=y7btkEsAAAAJ&hl=ko',
    orcid: 'https://orcid.org/0009-0009-8559-2191',
    website: '',
  },
  lab: {
    name: '스포츠 소비심리 연구실',
    description:
      '스포츠 소비자의 심리와 행동을 데이터에 기반해 분석하는 연구실입니다. 이 소개문은 임시 문구이므로 실제 연구실 설명으로 바꿔 주세요.',
    address: '대구광역시 달서구 달구벌대로 1095, 계명대학교 체육관 108호',
    notes: [
      '대학원생 및 연구 협력 문의는 이메일로 보내 주세요.',
      '정기 연구 세미나 일정은 추후 안내합니다. (임시 문구)',
    ],
  },
  cv: cvKo,
  i18n: {
    en: {
      cv: cvEn,
      name: 'Kwonhyuk Jung',
      title: 'Assistant Professor',
      affiliation: 'Department of Sport Marketing, Keimyung University',
      bio: 'My research examines the psychology and behavior of sport consumers. This text is a placeholder; please replace it with your own research statement.',
      interests: [
        'Sport consumer psychology',
        'Sport consumer behavior',
        'Sport sponsorship',
        'Fan engagement',
        'Sport marketing',
      ],
      lab: {
        name: 'Sport Consumer Psychology Lab',
        description:
          'We analyze the psychology and behavior of sport consumers using data. This description is a placeholder; please replace it with the actual lab description.',
        address:
          'Room 108, Gymnasium, Keimyung University, 1095 Dalgubeol-daero, Dalseo-gu, Daegu, Republic of Korea',
        notes: [
          'Graduate students and research collaborators are welcome to contact us by email.',
          'The regular research seminar schedule will be announced later. (placeholder)',
        ],
      },
    },
  },
}
