import type { ResearcherProfile } from '../../types'
import { cvEn, cvKo } from './cv'

/**
 * 교수 프로필.
 * 이름·소속·직위·이메일·사진·링크는 실제 정보입니다. 소개문(bio, lab.description)은 논문·약력을 바탕으로
 * 작성한 초안이므로 본인 표현에 맞게 다듬어 사용하세요.
 * 영어 화면에 보이는 내용은 아래 i18n.en 안에 있습니다.
 */
export const profile: ResearcherProfile = {
  name: '정권혁',
  title: '조교수',
  affiliation: '계명대학교 스포츠마케팅학과',
  bio: '스포츠 소비자는 무엇을 느끼고, 왜 그렇게 행동하는가를 연구합니다. 경희대학교에서 스포츠경영학으로 박사학위를 받았으며, 서비스스케이프와 지각된 가치, 충동구매·체면민감성·과시적 소비, Z세대의 스포츠 소비와 디지털 기술 수용, 태권도장·골프장 등 스포츠 서비스 현장의 경영과 스포츠지도자의 직무 문제를 주로 다룹니다. 설문 기반의 매개·조절효과 분석과 텍스트 마이닝을 활용한 빅데이터 분석을 함께 사용합니다.',
  interests: [
    '스포츠 소비자 행동',
    '충동구매·체면민감성·과시적 소비',
    '서비스스케이프와 지각된 가치',
    'Z세대 스포츠 소비',
    '태권도·골프 산업 경영',
    '텍스트 마이닝·빅데이터',
  ],
  email: 'jadenjeong@kmu.ac.kr',
  photoURL: '/profile.jpg',
  links: {
    scholar: 'https://scholar.google.com/citations?user=y7btkEsAAAAJ&hl=ko',
    orcid: 'https://orcid.org/0009-0009-8559-2191',
    website: '',
  },
  lab: {
    name: '스포츠 소비 행동과학 연구실',
    description:
      '스포츠 소비 행동과학 연구실(SCBS Lab)은 스포츠 소비자의 심리와 행동을 데이터에 기반해 과학적으로 이해하는 것을 목표로 합니다. 주요 연구 주제는 서비스스케이프·지각된 가치·행동의도 등 스포츠 서비스 소비, 충동구매·체면민감성·과시적 소비 같은 소비 심리, Z세대의 스포츠 참여와 디지털 기술 수용, 태권도장·골프장 등 스포츠 현장의 경영과 스포츠지도자의 직무 문제, 그리고 텍스트 마이닝을 활용한 소비자 인식 분석입니다.',
    address: '대구광역시 달서구 달구벌대로 1095, 계명대학교 체육관 108호',
    notes: ['대학원생 및 연구 협력 문의는 이메일로 보내 주세요.'],
  },
  cv: cvKo,
  i18n: {
    en: {
      cv: cvEn,
      name: 'Kwon-Hyuk Jeong',
      title: 'Assistant Professor',
      affiliation: 'Department of Sport Marketing, Keimyung University',
      bio: 'I study what sport consumers feel and why they behave the way they do. I received my Ph.D. in Sport Management from Kyung Hee University. My work focuses on servicescape and perceived value; impulse buying, face sensitivity, and conspicuous consumption; sport consumption and technology acceptance among Generation Z; and the management of sport service settings such as taekwondo gyms and golf facilities, along with sports instructors’ job-related issues. I combine survey-based mediation and moderation analyses with big data analysis using text mining.',
      interests: [
        'Sport consumer behavior',
        'Impulse buying, face sensitivity, and conspicuous consumption',
        'Servicescape and perceived value',
        'Generation Z sport consumption',
        'Taekwondo and golf industry management',
        'Text mining and big data',
      ],
      lab: {
        name: 'Sport Consumer Behavioral Science Lab',
        description:
          'The Sport Consumer Behavioral Science Lab (SCBS Lab) aims to understand the psychology and behavior of sport consumers scientifically and on the basis of data. Our main topics are sport service consumption (servicescape, perceived value, and behavioral intention); consumer psychology such as impulse buying, face sensitivity, and conspicuous consumption; sport participation and technology acceptance among Generation Z; the management of sport settings such as taekwondo gyms and golf facilities and sports instructors’ job-related issues; and the analysis of consumer perceptions with text mining.',
        address:
          'Room 108, Gymnasium, Keimyung University, 1095 Dalgubeol-daero, Dalseo-gu, Daegu, Republic of Korea',
        notes: ['Graduate students and research collaborators are welcome to contact us by email.'],
      },
    },
  },
}
