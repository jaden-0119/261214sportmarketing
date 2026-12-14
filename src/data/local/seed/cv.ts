import type { CvSection } from '../../types'

/**
 * 약력(CV). 화면의 /cv 페이지에 그대로 표시됩니다.
 * 항목을 추가·삭제하려면 해당 sections의 entries 배열에 { text: '...' }를 넣거나 지우세요.
 * 영어 버전(cvEn)은 같은 순서로 맞춰 두었으며, 학위논문 제목·학회 영문명은 번역본이므로 공식 표기로 확인해 주세요.
 */
export const cvKo: CvSection[] = [
  {
    id: 'education',
    title: '학력',
    groups: [
      {
        entries: [
          {
            text: '경희대학교 대학원 체육학 박사 (스포츠경영학)',
            detail: '학위논문: 팬데믹 상황 시 태권도장의 위기관리 경영방안',
          },
          {
            text: '경희대학교 대학원 체육학 석사 (스포츠경영학)',
            detail:
              '학위논문: 프로야구경기장의 서비스스케이프가 관계품질 및 행동의도에 미치는 영향',
          },
          { text: '경희대학교 체육학 학사 (태권도학, 체육학 복수전공)' },
        ],
      },
    ],
  },
  {
    id: 'academic',
    title: '주요 교육 경력',
    groups: [
      {
        entries: [
          { text: '계명대학교 스포츠마케팅학과 조교수' },
          { text: '경희대학교 강사' },
          { text: '한경국립대학교 강사' },
          { text: '협성대학교 객원교수' },
          { text: '을지대학교 강사' },
          { text: '단국대학교 강사' },
          { text: '성신여자대학교 강사' },
          { text: '오산대학교 강사' },
        ],
      },
    ],
  },
  {
    id: 'professional',
    title: '연구 및 전문 활동',
    groups: [
      {
        entries: [
          { text: '㈜핏닥 이사' },
          { text: 'WTPTA 이사' },
          { text: '경희대학교 2급 생활스포츠지도사 연수원 강사' },
          { text: '경기도태권도협회 겨루기 상임심판' },
          { text: '경기도스키협회 알파인 종목 코치' },
        ],
      },
    ],
  },
  {
    id: 'editorial',
    title: '학회 및 학술 활동',
    groups: [
      {
        entries: [
          { text: 'PLOS ONE Academic Editor' },
          { text: '한국무예학회 편집국장' },
          { text: '한국스포츠산업경영학회 이사' },
          { text: '한국융복합과학회 학술이사' },
          { text: '대한체육학회 이사' },
        ],
      },
    ],
  },
  {
    id: 'awards',
    title: '수상 경력',
    groups: [
      {
        entries: [
          { text: '경희대학교 대학원 2020학년도 후기 최우수학위논문상 (2021)' },
          { text: '한국스포츠산업경영학회 우수발표논문상 (2019)' },
          { text: '한국스포츠산업경영학회 우수발표논문상 (국제학술대회, 2017)' },
        ],
      },
    ],
  },
  {
    id: 'certifications',
    title: '주요 자격 및 전문 면허',
    groups: [
      {
        heading: '태권도 및 무도',
        entries: [
          { text: '태권도 5단' },
          { text: '세계태권도연맹(WT) 3급 겨루기 국제심판' },
          { text: '대한태권도협회 3급 사범지도자' },
          { text: '대한태권도협회 3급 겨루기 심판' },
          { text: '대한태권도협회 3급 격파 심판' },
          { text: '대한장애인태권도협회 3급 장애인 태권도 심판' },
          { text: '유도 초단' },
        ],
      },
      {
        heading: '스포츠 지도 및 심판',
        entries: [
          { text: '생활스포츠지도사 2급 (보디빌딩)' },
          { text: '생활스포츠지도사 2급 (스키)' },
          { text: '유소년스포츠지도사 (보디빌딩)' },
          { text: '노인스포츠지도사 (보디빌딩)' },
          { text: '스노보드 지도자 레벨 1' },
          { text: '스노보드 2급 심판' },
          { text: '스키(알파인) 2급 심판' },
          { text: '웨이크보드 3급 지도자' },
          { text: '수상스키 3급 지도자' },
        ],
      },
      {
        heading: '기타 전문 자격',
        entries: [
          { text: '스포츠안전관리사 2급' },
          { text: '체육시설안전관리사 2급' },
          { text: 'CPR / First Aid / AED' },
        ],
      },
    ],
  },
]

export const cvEn: CvSection[] = [
  {
    id: 'education',
    title: 'Education',
    groups: [
      {
        entries: [
          {
            text: 'Ph.D. in Physical Education (Sport Management), Graduate School, Kyung Hee University',
            detail: 'Dissertation: Crisis Management Strategies for Taekwondo Gyms in a Pandemic',
          },
          {
            text: 'M.S. in Physical Education (Sport Management), Graduate School, Kyung Hee University',
            detail:
              'Thesis: The Effects of Servicescape at Professional Baseball Stadiums on Relationship Quality and Behavioral Intention',
          },
          {
            text: 'B.S. in Physical Education (Taekwondo Studies; double major in Physical Education), Kyung Hee University',
          },
        ],
      },
    ],
  },
  {
    id: 'academic',
    title: 'Academic Experience',
    groups: [
      {
        entries: [
          { text: 'Assistant Professor, Department of Sport Marketing, Keimyung University' },
          { text: 'Lecturer, Kyung Hee University' },
          { text: 'Lecturer, Hankyong National University' },
          { text: 'Visiting Professor, Hyupsung University' },
          { text: 'Lecturer, Eulji University' },
          { text: 'Lecturer, Dankook University' },
          { text: 'Lecturer, Sungshin Women’s University' },
          { text: 'Lecturer, Osan University' },
        ],
      },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Experience',
    groups: [
      {
        entries: [
          { text: 'Director, Fitdoc Co., Ltd.' },
          { text: 'Director, WTPTA' },
          {
            text: 'Instructor, Level-2 Recreational Sport Instructor Training Institute, Kyung Hee University',
          },
          { text: 'Standing Referee (Sparring), Gyeonggi-do Taekwondo Association' },
          { text: 'Coach (Alpine), Gyeonggi-do Ski Association' },
        ],
      },
    ],
  },
  {
    id: 'editorial',
    title: 'Academic & Editorial Activities',
    groups: [
      {
        entries: [
          { text: 'Academic Editor, PLOS ONE' },
          { text: 'Managing Editor, Korean Society of Martial Arts' },
          { text: 'Director, Korean Society of Sport Industry and Management' },
          { text: 'Academic Director, Korean Society of Convergence Science' },
          { text: 'Director, Korean Society of Sport Science' },
        ],
      },
    ],
  },
  {
    id: 'awards',
    title: 'Awards',
    groups: [
      {
        entries: [
          {
            text: 'Best Dissertation Award (Fall 2020), Graduate School of Kyung Hee University (2021)',
          },
          {
            text: 'Excellent Paper Presentation Award, Korean Society of Sport Industry and Management (2019)',
          },
          {
            text: 'Excellent Paper Presentation Award (International Conference), Korean Society of Sport Industry and Management (2017)',
          },
        ],
      },
    ],
  },
  {
    id: 'certifications',
    title: 'Professional Certifications',
    groups: [
      {
        heading: 'Taekwondo & Martial Arts',
        entries: [
          { text: 'Taekwondo 5th Dan' },
          { text: 'World Taekwondo (WT) Class 3 International Referee (Kyorugi)' },
          { text: 'Korea Taekwondo Association (KTA) Class 3 Instructor' },
          { text: 'KTA Class 3 Kyorugi (Sparring) Referee' },
          { text: 'KTA Class 3 Breaking (Gyeokpa) Referee' },
          { text: 'Korea Para Taekwondo Association Class 3 Para Taekwondo Referee' },
          { text: 'Judo 1st Dan' },
        ],
      },
      {
        heading: 'Sport Coaching & Officiating',
        entries: [
          { text: 'Level-2 Recreational Sport Instructor (Bodybuilding)' },
          { text: 'Level-2 Recreational Sport Instructor (Skiing)' },
          { text: 'Youth Sport Instructor (Bodybuilding)' },
          { text: 'Senior Sport Instructor (Bodybuilding)' },
          { text: 'Snowboard Instructor Level 1' },
          { text: 'Snowboard Class 2 Referee' },
          { text: 'Alpine Ski Class 2 Referee' },
          { text: 'Wakeboard Class 3 Instructor' },
          { text: 'Water Ski Class 3 Instructor' },
        ],
      },
      {
        heading: 'Other Professional Certifications',
        entries: [
          { text: 'Sports Safety Manager, Class 2' },
          { text: 'Sports Facility Safety Manager, Class 2' },
          { text: 'CPR / First Aid / AED' },
        ],
      },
    ],
  },
]
