import type { Project } from '../../types'

/**
 * 샘플 연구 프로젝트 3개 (모두 가상).
 * relatedPublicationIds에는 publications.ts의 id를 넣으면 상세 화면에 논문 링크가 생깁니다.
 */
const stamp = '2025-01-01T00:00:00.000Z'

export const projects: Project[] = [
  {
    id: 'sample-proj-1',
    title: '[샘플] 프로스포츠 팬 참여 플랫폼 효과 분석',
    summary:
      '가상의 샘플 프로젝트입니다. 구단 공식 앱과 소셜 미디어를 통한 팬 참여가 관람 및 소비 행동에 미치는 영향을 장기 추적하는 연구를 가정했습니다.',
    status: 'ongoing',
    startDate: '2025-03',
    endDate: '2027-02',
    funder: '샘플연구재단 (가상)',
    members: ['연구책임자 (샘플)', '김샘플 (박사과정)', '이예시 (석사과정)'],
    relatedPublicationIds: ['sample-pub-1', 'sample-pub-3'],
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: '[Sample] Effects of a Professional Sport Fan Engagement Platform',
        summary:
          'A fictitious sample project. It assumes a longitudinal study of how fan engagement through a club app and social media affects attendance and spending.',
        funder: 'Sample Research Foundation (fictitious)',
        members: [
          'Principal investigator (sample)',
          'Kim, Sample (Ph.D. student)',
          'Lee, Example (M.A. student)',
        ],
      },
    },
  },
  {
    id: 'sample-proj-2',
    title: '[샘플] 지역 연고 스포츠 이벤트의 지역경제·브랜드 효과',
    summary:
      '가상의 샘플 프로젝트입니다. 지역 스포츠 이벤트가 방문객 소비와 도시 브랜드 이미지에 미치는 효과를 다룬다고 가정한 예시입니다.',
    status: 'ongoing',
    startDate: '2024-09',
    endDate: '2026-08',
    funder: '샘플지역진흥원 (가상)',
    members: ['연구책임자 (샘플)', '박데모 (박사과정)'],
    relatedPublicationIds: ['sample-pub-4'],
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: '[Sample] Regional Economic and Brand Effects of Local Sport Events',
        summary:
          'A fictitious sample project. It assumes a study of how local sport events affect visitor spending and city brand image.',
        funder: 'Sample Regional Development Agency (fictitious)',
        members: ['Principal investigator (sample)', 'Park, Demo (Ph.D. student)'],
      },
    },
  },
  {
    id: 'sample-proj-3',
    title: '[샘플] 스폰서십 효과 측정 지표 개발',
    summary:
      '가상의 샘플 프로젝트입니다. 스폰서십 투자 대비 효과를 측정하는 지표 체계를 개발한 과제를 가정한 예시이며 완료 상태 표시를 확인하기 위한 항목입니다.',
    status: 'completed',
    startDate: '2022-04',
    endDate: '2024-03',
    funder: '샘플체육진흥기관 (가상)',
    members: ['연구책임자 (샘플)', '김샘플 (석사과정)'],
    relatedPublicationIds: ['sample-pub-2'],
    createdAt: stamp,
    updatedAt: stamp,
    i18n: {
      en: {
        title: '[Sample] Developing Metrics for Sponsorship Effectiveness',
        summary:
          'A fictitious sample project assuming the development of a metric system for sponsorship return on investment. Included to check how completed projects are displayed.',
        funder: 'Sample Sport Promotion Agency (fictitious)',
        members: ['Principal investigator (sample)', 'Kim, Sample (M.A. student)'],
      },
    },
  },
]
