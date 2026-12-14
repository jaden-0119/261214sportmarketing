import type { Publication } from '../../types'

/**
 * 샘플 논문 6편 (모두 가상의 내용입니다).
 *
 * - 실제 논문으로 오인되지 않도록 제목 앞에 [샘플]을 붙였고, doi는 의도적으로 비워 두었습니다.
 * - 내 논문으로 바꾸려면: 이 배열의 객체를 수정하거나 삭제하고, 같은 모양으로 추가하세요.
 *   (id는 주소(/publications/아이디)에 쓰이므로 영문 소문자·숫자·하이픈 권장)
 * - 저자는 영문 "성, 이름" 형식으로 쓰면 APA 인용문에서 이니셜로 자동 변환됩니다.
 */
const stamp = '2025-01-01T00:00:00.000Z'

export const publications: Publication[] = [
  {
    id: 'sample-pub-1',
    title: '[샘플] 프로스포츠 팬 몰입이 시즌권 재구매 의도에 미치는 영향',
    authors: ['Sample, Alpha', 'Example, Beta'],
    year: 2025,
    venue: 'Journal of Sample Sport Marketing',
    volume: '12',
    issue: '1',
    pages: '1-20',
    doi: '',
    abstract:
      '본 샘플 초록은 화면 확인용 가상 텍스트입니다. 팬 몰입, 팀 동일시, 시즌권 재구매 의도 간의 관계를 가정하여 구성한 예시이며 실제 연구 결과가 아닙니다.',
    keywords: ['팬 몰입', '시즌권', '재구매 의도'],
    type: 'journal',
    indexing: ['SSCI', 'SCOPUS'],
    featured: true,
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title:
          '[Sample] Effects of Professional Sport Fan Engagement on Season Ticket Repurchase Intention',
        abstract:
          'This sample abstract is fictitious text for layout checking. It illustrates a hypothetical study of fan engagement, team identification and season ticket repurchase intention; it does not report real findings.',
        keywords: ['Fan engagement', 'Season tickets', 'Repurchase intention'],
      },
    },
  },
  {
    id: 'sample-pub-2',
    title: '[샘플] 스포츠 스폰서십 진정성 지각과 브랜드 태도의 관계',
    authors: ['Example, Beta', 'Sample, Alpha', 'Demo, Gamma'],
    year: 2024,
    venue: 'Journal of Sample Sport Marketing',
    volume: '11',
    issue: '3',
    pages: '45-62',
    doi: '',
    abstract:
      '가상의 샘플 초록입니다. 스폰서십 진정성이 브랜드 태도에 미치는 영향을 설명하는 가상의 연구 틀을 예시로 보여 줍니다.',
    keywords: ['스폰서십', '진정성', '브랜드 태도'],
    type: 'journal',
    indexing: ['SSCI'],
    featured: true,
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: '[Sample] Perceived Sponsorship Authenticity and Brand Attitude',
        abstract:
          'Fictitious sample abstract. It illustrates a hypothetical framework in which sponsorship authenticity shapes brand attitude.',
        keywords: ['Sponsorship', 'Authenticity', 'Brand attitude'],
      },
    },
  },
  {
    id: 'sample-pub-3',
    title: '[샘플] 이스포츠 시청 동기와 소셜 미디어 참여 행동',
    authors: ['Demo, Gamma', 'Sample, Alpha'],
    year: 2024,
    venue: 'Sample International Review of Esports',
    volume: '5',
    issue: '2',
    pages: '101-118',
    doi: '',
    abstract:
      '가상의 샘플 초록입니다. 이스포츠 시청 동기와 소셜 미디어 참여의 관계를 다루는 예시 연구를 가정하여 작성했습니다.',
    keywords: ['이스포츠', '시청 동기', '소셜 미디어'],
    type: 'journal',
    indexing: ['SCOPUS'],
    featured: true,
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: '[Sample] Esports Viewing Motives and Social Media Engagement Behavior',
        abstract:
          'Fictitious sample abstract. It illustrates a hypothetical study linking esports viewing motives to social media engagement.',
        keywords: ['Esports', 'Viewing motives', 'Social media'],
      },
    },
  },
  {
    id: 'sample-pub-4',
    title: '[샘플] 지역 연고 구단의 지역사회 공헌 활동이 지역 주민 지지에 미치는 효과',
    authors: ['박샘플', '김샘플'],
    year: 2023,
    venue: '샘플스포츠산업경영학회지',
    volume: '28',
    issue: '4',
    pages: '77-95',
    doi: '',
    abstract:
      '가상의 샘플 초록입니다. 구단의 지역사회 공헌 활동 인식이 주민의 구단 지지 태도로 이어지는 과정을 가정한 예시입니다.',
    keywords: ['지역사회 공헌', '연고지', '구단 지지'],
    type: 'journal',
    indexing: ['KCI'],
    featured: false,
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: "[Sample] Effects of a Local Club's Community Contribution on Resident Support",
        authors: ['Park, Sample', 'Kim, Sample'],
        venue: 'Sample Journal of Sport Industry Management',
        abstract:
          "Fictitious sample abstract. It illustrates a hypothetical process in which perceived community contribution leads to residents' support for a club.",
        keywords: ['Community contribution', 'Home region', 'Club support'],
      },
    },
  },
  {
    id: 'sample-pub-5',
    title: '[샘플] 생활체육 참여자의 디지털 앱 이용 경험과 지속 참여',
    authors: ['Sample, Alpha', 'Test, Delta'],
    year: 2022,
    venue: 'Proceedings of the Sample Conference on Sport Management',
    pages: '210-216',
    doi: '',
    abstract: '가상의 샘플 초록입니다. 학술대회 발표 논문 형식을 보여 주기 위한 예시 텍스트입니다.',
    keywords: ['디지털 앱', '생활체육', '지속 참여'],
    type: 'conference',
    indexing: [],
    featured: false,
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title:
          '[Sample] Digital App Experience and Continued Participation Among Recreational Sport Participants',
        abstract: 'Fictitious sample abstract. Example text showing the conference-paper format.',
        keywords: ['Digital app', 'Recreational sport', 'Continued participation'],
      },
    },
  },
  {
    id: 'sample-pub-6',
    title: '[샘플] 스포츠마케팅의 이해: 이론과 사례',
    authors: ['Sample, Alpha'],
    year: 2021,
    venue: '샘플출판사',
    doi: '',
    abstract: '가상의 샘플 저서 소개입니다. 저서 유형 표시를 확인하기 위한 예시 항목입니다.',
    keywords: ['스포츠마케팅', '교재'],
    type: 'book',
    indexing: [],
    featured: false,
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: '[Sample] Understanding Sport Marketing: Theory and Cases',
        venue: 'Sample Publisher',
        abstract:
          'Fictitious sample book description, used to check how the book type is displayed.',
        keywords: ['Sport marketing', 'Textbook'],
      },
    },
  },
]
