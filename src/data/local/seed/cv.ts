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
          { text: '계명대학교 체육대학 스포츠마케팅학과 조교수' },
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
          { text: '계명대학교 노인스포츠지도사 연수원 강사' },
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
    id: 'books',
    title: '전문서적 (총 10권)',
    groups: [
      {
        heading: '공동저자: 송정명, 김효림, 정권혁 · 출판사: (사)한국태권도문화연구원',
        entries: [
          { text: '태권도 수련생을 위한 52주 자녀교육 1 (2024)' },
          { text: '태권도 수련생을 위한 52주 건강 1 (2024)' },
          { text: '태권도 수련생을 위한 52주 인성동화 1 (2024)' },
          { text: '태권도 수련생을 위한 52주 자녀교육 2 (2024)' },
          { text: '태권도 수련생을 위한 52주 건강 2 (2024)' },
          { text: '태권도 수련생을 위한 52주 인성동화 2 (2024)' },
          { text: '태권도 수련생을 위한 52주 자녀교육 3 (2024)' },
          { text: '태권도 수련생을 위한 52주 건강 3 (2024)' },
          { text: '태권도 수련생을 위한 52주 인성동화 3 (2024)' },
          { text: '태권도 수련생을 위한 52주 인성동화 4 (2024)' },
        ],
      },
    ],
  },
  {
    id: 'conferences',
    title: '학술대회 발표실적 (총 9건)',
    groups: [
      {
        heading: '2017',
        entries: [
          {
            text: 'The effect of service recovery justice in sports brand stores on Customers’ recovery satisfaction and behavioral intentions.',
            detail: 'Kwon-Hyuk Jeong, Dong-Kyun Kim, & Ikki Jeon · 한국스포츠산업경영학회',
          },
          {
            text: '청소년기 중도탈락 태권도선수의 재사회화 과정 및 진로형성에 관한 고찰',
            detail: '정권혁, 김동균, 전익기 · 한국스포츠사회학회',
          },
        ],
      },
      {
        heading: '2018',
        entries: [
          {
            text: '텍스트 마이닝 기법을 활용한 ‘고척스카이돔’에 관한 빅데이터 분석',
            detail: '정권혁, 김효림, 전익기 · 한국스포츠산업경영학회',
          },
        ],
      },
      {
        heading: '2019',
        entries: [
          {
            text: '텍스트 마이닝 기법을 활용한 프로야구 인식변화에 관한 빅데이터 분석',
            detail: '정권혁, 김동균, 전익기 · 한국스포츠산업경영학회',
          },
        ],
      },
      {
        heading: '2022',
        entries: [
          {
            text: '체험경제이론을 적용한 MZ세대의 프로야구 관람경험과 관람행동의 관계',
            detail: '정건하, 정권혁, 전익기 · 한국스포츠산업경영학회',
          },
        ],
      },
      {
        heading: '2025',
        entries: [
          {
            text: 'Effect of Eco-Friendly Management on Golfers’ Intention to Return: The Roles of Green Image, Perceived Quality, and Green Marketing.',
            detail:
              'Kwon-Hyuk Jeong & Chulhwan Choi · Asian Association for Sport Management (AASM)',
          },
          {
            text: 'Investigation on the Differences in Spectator Experience, National Image, and Host Region Perception by Continental Types: Focusing on Republic of Korea-Hosted International Taekwondo Championships.',
            detail:
              'Ji-Yoon Jeong, Seong-Sub Shim, & Kwon-Hyuk Jeong · 한국스포츠산업경영학회 (국제학술대회)',
          },
          {
            text: '태권도 선수와 지도자의 태권도 용품 선택속성 및 소비성향 비교 연구',
            detail: '정지윤, 심성섭, 정권혁 · 한국스포츠산업경영학회 (전국체전)',
          },
        ],
      },
      {
        heading: '2026',
        entries: [
          {
            text: '디지털 스포츠 교육 환경에서 행동의도에 관한 연구: 플로우의 심리적 메커니즘과 디지털 리터러시의 경계조건을 중심으로 한 확장된 UTAUT 모형',
            detail: '정권혁, 최철환 · 한국스포츠산업경영학회 (전국체전)',
          },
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
          { text: 'Instructor, Senior Sport Instructor Training Institute, Keimyung University' },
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
    id: 'books',
    title: 'Books (10 volumes in total)',
    groups: [
      {
        heading:
          'Co-authors: Jung-Myeong Song, Hyo-Rim Kim, Kwon-Hyuk Jeong · Publisher: Korea Taekwondo Culture Research Institute',
        entries: [
          { text: '52 Weeks of Parenting Education for Taekwondo Trainees, Vol. 1 (2024)' },
          { text: '52 Weeks of Health for Taekwondo Trainees, Vol. 1 (2024)' },
          { text: '52 Weeks of Character-Building Stories for Taekwondo Trainees, Vol. 1 (2024)' },
          { text: '52 Weeks of Parenting Education for Taekwondo Trainees, Vol. 2 (2024)' },
          { text: '52 Weeks of Health for Taekwondo Trainees, Vol. 2 (2024)' },
          { text: '52 Weeks of Character-Building Stories for Taekwondo Trainees, Vol. 2 (2024)' },
          { text: '52 Weeks of Parenting Education for Taekwondo Trainees, Vol. 3 (2024)' },
          { text: '52 Weeks of Health for Taekwondo Trainees, Vol. 3 (2024)' },
          { text: '52 Weeks of Character-Building Stories for Taekwondo Trainees, Vol. 3 (2024)' },
          { text: '52 Weeks of Character-Building Stories for Taekwondo Trainees, Vol. 4 (2024)' },
        ],
      },
    ],
  },
  {
    id: 'conferences',
    title: 'Conference Presentations (9 in total)',
    groups: [
      {
        heading: '2017',
        entries: [
          {
            text: 'The effect of service recovery justice in sports brand stores on Customers’ recovery satisfaction and behavioral intentions.',
            detail:
              'Kwon-Hyuk Jeong, Dong-Kyun Kim, & Ikki Jeon · Korean Society of Sport Industry and Management',
          },
          {
            text: 'A study on the re-socialization process and career formation of Taekwondo athletes who dropped out during adolescence',
            detail:
              'Kwon-Hyuk Jeong, Dong-Kyun Kim, & Ikki Jeon · Korean Society for the Sociology of Sport',
          },
        ],
      },
      {
        heading: '2018',
        entries: [
          {
            text: 'A big data analysis of ‘Gocheok Sky Dome’ using text mining',
            detail:
              'Kwon-Hyuk Jeong, Hyo-Rim Kim, & Ikki Jeon · Korean Society of Sport Industry and Management',
          },
        ],
      },
      {
        heading: '2019',
        entries: [
          {
            text: 'A big data analysis of changing perceptions of professional baseball using text mining',
            detail:
              'Kwon-Hyuk Jeong, Dong-Kyun Kim, & Ikki Jeon · Korean Society of Sport Industry and Management',
          },
        ],
      },
      {
        heading: '2022',
        entries: [
          {
            text: 'The relationship between Generation MZ’s professional baseball spectating experience and spectating behavior: Applying experience economy theory',
            detail:
              'Geon-Ha Jeong, Kwon-Hyuk Jeong, & Ikki Jeon · Korean Society of Sport Industry and Management',
          },
        ],
      },
      {
        heading: '2025',
        entries: [
          {
            text: 'Effect of Eco-Friendly Management on Golfers’ Intention to Return: The Roles of Green Image, Perceived Quality, and Green Marketing.',
            detail:
              'Kwon-Hyuk Jeong & Chulhwan Choi · Asian Association for Sport Management (AASM)',
          },
          {
            text: 'Investigation on the Differences in Spectator Experience, National Image, and Host Region Perception by Continental Types: Focusing on Republic of Korea-Hosted International Taekwondo Championships.',
            detail:
              'Ji-Yoon Jeong, Seong-Sub Shim, & Kwon-Hyuk Jeong · Korean Society of Sport Industry and Management (International Conference)',
          },
          {
            text: 'A comparative study of Taekwondo athletes’ and instructors’ equipment selection attributes and consumption tendencies',
            detail:
              'Ji-Yoon Jeong, Seong-Sub Shim, & Kwon-Hyuk Jeong · Korean Society of Sport Industry and Management (National Sports Festival)',
          },
        ],
      },
      {
        heading: '2026',
        entries: [
          {
            text: 'A study on behavioral intention in digital sport education environments: An extended UTAUT model focusing on the psychological mechanism of flow and the boundary condition of digital literacy',
            detail:
              'Kwon-Hyuk Jeong & Chulhwan Choi · Korean Society of Sport Industry and Management (National Sports Festival)',
          },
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
