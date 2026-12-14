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
  affiliation: '계명대학교 체육대학 스포츠마케팅학과',
  bio: '스포츠 소비자는 무엇을 느끼고, 왜 그렇게 행동하는가를 연구합니다.',
  interests: [
    '스포츠 소비자의 심리와 의사결정',
    '스포츠 브랜드·마케팅 전략',
    '스포츠 조직의 관리와 행동',
    '디지털 기술 수용과 스포츠산업 혁신',
  ],
  researchAreas: [
    { field: 'Sports Consumer Behavior', topics: '스포츠 소비자행동, 구매의사결정, 소비성향' },
    { field: 'Sport Marketing & Branding', topics: '스포츠마케팅, 브랜드 이미지, 브랜드 경험' },
    { field: 'Consumer Psychology', topics: '소비심리, 태도, 감정, 행동의도' },
    { field: 'Digital Sport & AI', topics: 'AI 스포츠, 디지털 전환, 기술수용' },
    { field: 'Sport Management', topics: '스포츠 조직관리, 조직행동, 스포츠산업' },
    { field: 'Sport Participation & Psychology', topics: '스포츠 참여행동, 운동심리, 운동 경험' },
  ],
  intro: [
    '정권혁은 스포츠경영학 박사로, 스포츠마케팅과 스포츠경영을 기반으로 스포츠 소비자행동 및 행동과학 분야를 연구하고 있다.',
    '주요 연구 관심 분야는 스포츠 소비자의 심리적 특성과 의사결정 과정, 스포츠 브랜드 및 마케팅 전략, 스포츠 조직의 관리와 행동, 디지털 기술 수용 및 스포츠산업의 혁신이다.',
    '특히 소비자행동이론과 기술수용모형, 행동과학적 접근을 활용하여 스포츠 소비자의 태도 형성과 행동의도, 소비 의사결정의 구조적 관계를 분석하는 데 관심을 두고 있다.',
    '또한 양적 연구방법론을 기반으로 구조방정식모형(SEM), 다변량분석(MANOVA), 매개 및 조절효과 분석 등 다양한 통계적 분석기법을 활용하여 스포츠산업의 현상을 실증적으로 규명하고 있다.',
    '현재 계명대학교 체육대학 스포츠마케팅학과에서 연구 및 교육 활동을 수행하고 있으며, 국내외 학술활동과 학술지 편집 활동을 통해 스포츠경영 및 스포츠마케팅 분야의 학문적 발전에 기여하고 있다.',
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
    subtitle: 'Sport Consumer Behavioral Science Lab (SCBS Lab)',
    description:
      '스포츠 소비 행동과학 연구실은 스포츠 소비자의 심리적 특성과 행동 메커니즘을 과학적으로 탐구하고, 이를 바탕으로 스포츠산업의 지속적인 발전과 혁신을 모색하는 연구 공간이다.',
    paragraphs: [
      '본 연구실은 스포츠마케팅과 스포츠경영을 중심으로 소비자행동, 소비심리, 조직행동 및 디지털 기술 수용 등 다양한 학문적 영역을 융합하여 연구한다. 특히 스포츠 소비자의 인식, 태도, 감정 및 행동의도가 실제 소비행동과 의사결정으로 이어지는 과정을 분석하고, 스포츠산업 현장에서 활용할 수 있는 이론적·실무적 시사점을 도출하는 데 중점을 둔다.',
      '최근에는 인공지능(AI), 디지털 전환, 플랫폼 기반 스포츠 서비스 등 급변하는 스포츠산업 환경에 주목하고 있으며, 기술 수용과 소비자 경험, 디지털 환경에서의 행동 변화 등을 주요 연구 주제로 다루고 있다.',
      '궁극적으로 본 연구실은 과학적 연구방법론과 융합적 사고를 바탕으로 스포츠 소비자에 대한 이해를 확장하고, 학문적 가치와 산업적 활용 가능성을 동시에 창출하는 것을 지향한다.',
    ],
    philosophy: 'Understanding Consumer Behavior, Advancing Sport Industry.',
    address: '대구광역시 달서구 달구벌대로 1095, 계명대학교 체육관 108호',
    phone: '053-580-5551',
    fax: '0504-499-8456',
    notes: ['대학원생 및 연구 협력 문의는 이메일로 보내 주세요.'],
  },
  cv: cvKo,
  i18n: {
    en: {
      cv: cvEn,
      name: 'Kwon-Hyuk Jeong',
      title: 'Assistant Professor',
      affiliation:
        'Department of Sports Marketing, College of Physical Education, Keimyung University',
      bio: 'I study what sport consumers feel and why they behave the way they do.',
      interests: [
        'Psychological characteristics and decision-making of sport consumers',
        'Sport brand and marketing strategy',
        'Management and behavior in sport organizations',
        'Digital technology acceptance and innovation in the sport industry',
      ],
      researchAreas: [
        {
          field: 'Sports Consumer Behavior',
          topics: 'Sport consumer behavior, purchase decision-making, consumption propensity',
        },
        {
          field: 'Sport Marketing & Branding',
          topics: 'Sport marketing, brand image, brand experience',
        },
        {
          field: 'Consumer Psychology',
          topics: 'Consumer psychology, attitudes, emotions, behavioral intention',
        },
        {
          field: 'Digital Sport & AI',
          topics: 'AI in sport, digital transformation, technology acceptance',
        },
        {
          field: 'Sport Management',
          topics: 'Sport organization management, organizational behavior, sport industry',
        },
        {
          field: 'Sport Participation & Psychology',
          topics: 'Sport participation behavior, exercise psychology, exercise experience',
        },
      ],
      intro: [
        'Kwon-Hyuk Jeong holds a Ph.D. in Sport Management and studies sport consumer behavior and behavioral science, grounded in sport marketing and sport management.',
        'His main research interests are the psychological characteristics and decision-making processes of sport consumers, sport brand and marketing strategy, management and behavior in sport organizations, digital technology acceptance, and innovation in the sport industry.',
        'He is particularly interested in analyzing the structural relationships among attitude formation, behavioral intention, and consumption decision-making of sport consumers, drawing on consumer behavior theory, technology acceptance models, and behavioral science approaches.',
        'Based on quantitative research methodology, he empirically examines phenomena in the sport industry using a range of statistical techniques, including structural equation modeling (SEM), multivariate analysis of variance (MANOVA), and mediation and moderation analyses.',
        'He currently conducts research and teaching in the Department of Sports Marketing, College of Physical Education, at Keimyung University, and contributes to the academic development of sport management and sport marketing through scholarly activities in Korea and abroad and through journal editorial work.',
      ],
      lab: {
        name: 'Sport Consumer Behavioral Science Lab',
        subtitle: 'Sport Consumer Behavioral Science Lab (SCBS Lab)',
        description:
          'The Sport Consumer Behavioral Science Lab is a research space that scientifically explores the psychological characteristics and behavioral mechanisms of sport consumers and, on that basis, seeks the sustainable development and innovation of the sport industry.',
        paragraphs: [
          'The lab centers on sport marketing and sport management and integrates diverse academic areas, including consumer behavior, consumer psychology, organizational behavior, and digital technology acceptance. In particular, it analyzes how sport consumers’ perceptions, attitudes, emotions, and behavioral intentions lead to actual consumption behavior and decision-making, and it derives theoretical and practical implications that can be used in the field of the sport industry.',
          'Recently, the lab has paid attention to the rapidly changing environment of the sport industry, such as artificial intelligence (AI), digital transformation, and platform-based sport services, and addresses technology acceptance, consumer experience, and behavioral change in digital environments as major research topics.',
          'Ultimately, based on scientific research methodology and integrative thinking, the lab aims to broaden the understanding of sport consumers and to create academic value and industrial applicability at the same time.',
        ],
        philosophy: 'Understanding Consumer Behavior, Advancing Sport Industry.',
        address:
          'Room 108, Gymnasium, Keimyung University, 1095 Dalgubeol-daero, Dalseo-gu, Daegu, Republic of Korea',
        phone: '+82-53-580-5551',
        fax: '+82-504-499-8456',
        notes: ['Graduate students and research collaborators are welcome to contact us by email.'],
      },
    },
  },
}
