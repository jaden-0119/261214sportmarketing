# 스포츠마케팅 연구 포트폴리오 (MVP)

교수의 논문·연구 프로젝트를 소개하고, 각 논문/프로젝트마다 동료 교수·대학원생이 토론(댓글)할 수 있는 웹사이트입니다.

- **지금 단계**: Firebase 없이 동작합니다. 논문·프로필은 `seed/` 파일에서(정권혁 교수의 실제 업적 목록), 댓글은 내 브라우저(localStorage)에 저장됩니다.
- **다음 단계**: Firebase **Spark(무료) 요금제**의 Firestore + Google 로그인으로 교체합니다. (화면 코드는 고치지 않도록 설계되어 있습니다.)
- 논문 목록은 ORCID·Crossref·OpenAlex·Google Scholar에서 가져온 실제 업적입니다. 연구 프로젝트는 현재 등록된 것이 없습니다.

## 1. 내 컴퓨터에서 실행하기

필요한 것: **Node.js 22 이상** ([nodejs.org](https://nodejs.org)의 LTS 버전)

> 처음 요구사항은 Node 20 이상이었지만, 최신 Vite 8 / Vitest 5가 Node 22 이상을 요구해서 22로 올렸습니다.

```bash
npm install
```

```bash
npm run dev
```

터미널에 나온 주소(보통 http://localhost:5173)를 브라우저에서 엽니다.

| 명령어           | 하는 일                       |
| ---------------- | ----------------------------- |
| `npm run dev`    | 개발 서버 실행                |
| `npm run build`  | 배포용 파일을 `dist/`에 생성  |
| `npm run test`   | 테스트 실행                   |
| `npm run lint`   | 코드 검사(ESLint)             |
| `npm run format` | 코드 모양 자동 정리(Prettier) |

## 2. 샘플 데이터를 내 실제 정보로 바꾸기

모두 `src/data/local/seed/` 폴더 안에 있습니다. 파일을 열어 글자만 고치면 됩니다.

| 바꿀 내용                          | 파일              | 고칠 부분                                                                                         |
| ---------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------- |
| 이름·소속·직위·소개·관심 분야·링크 | `profile.ts`      | `name`, `affiliation`, `title`, `bio`, `interests`, `email`, `links`(Scholar/ORCID)               |
| 연구실 소개·연락처·주소            | `profile.ts`      | `lab` 항목                                                                                        |
| 논문                               | `publications.ts` | 배열 안의 객체를 고치거나 복사해 추가. `title`, `authors`, `year`, `doi` 등. 제목의 `[샘플]` 삭제 |
| 연구 프로젝트                      | `projects.ts`     | `title`, `summary`, `status`(`ongoing`/`completed`), 기간, 참여자, `relatedPublicationIds`        |

작성 요령

- 논문 `id`는 주소에 쓰입니다(예: `/publications/my-paper-2025`). 영문 소문자·숫자·하이픈을 권장합니다.
- 저자는 영문이면 `"Hong, Gil-Dong"`처럼 **"성, 이름"** 으로 쓰세요. APA 인용문에서 `Hong, G.-D.`로 자동 변환됩니다. 한글 이름은 그대로 표시됩니다.
- `doi`에는 `10.xxxx/xxxx` 형식만 적습니다. 모르면 빈칸(`''`)으로 두세요. **존재하지 않는 DOI를 임의로 적지 마세요.**
- 프로필 사진: 사진 파일을 `public/` 폴더에 넣고 `photoURL: '/내사진.jpg'`처럼 적습니다.
- 프로젝트의 `relatedPublicationIds`에는 논문의 `id`를 넣습니다.

> 주의: 토론 댓글은 지금 **내 브라우저에만** 저장됩니다. 다른 사람과 공유되지 않고, 로그인도 "데모"(실제 인증 아님)입니다. 실제 토론은 Firebase 연동 후에 동작합니다.

## 3. GitHub에 올리고 Netlify로 배포하기 (내가 할 일)

1. GitHub에서 새 저장소를 만들고 이 코드를 올립니다. (push는 요청하시면 도와드립니다.)
2. [Netlify](https://www.netlify.com)에 로그인 → **Add new site → Import an existing project** → GitHub 저장소 선택.
3. 빌드 설정은 `netlify.toml`에 이미 들어 있어 그대로 **Deploy** 하면 됩니다.
   (빌드 명령 `npm run build`, 배포 폴더 `dist`, Node 22, 새로고침 404 방지 리다이렉트)
4. 배포가 끝나면 Netlify가 준 주소로 접속해 확인합니다.

## 4. 폴더 구조

```
src/
├─ pages/            화면(홈, 논문 목록/상세, 프로젝트 목록/상세, 소개, 404)
├─ components/       공용 부품 (Layout, 카드, 토론 영역 discussion/ 등)
├─ hooks/            데이터·로그인·댓글을 쓰기 위한 훅
├─ lib/              APA 7 인용 포맷터, 날짜 표시, 댓글 규칙
└─ data/
   ├─ types.ts       Publication, Project, Comment, UserProfile 등 타입
   ├─ repository.ts  PortfolioRepository / DiscussionRepository / AuthService 인터페이스
   ├─ index.ts       구현체를 고르는 팩토리 (VITE_DATA_SOURCE: local | firebase)
   ├─ local/         이번 단계 구현체 + seed/ 샘플 데이터
   └─ firebase/      다음 단계 자리 (지금은 "아직 구현되지 않음" 오류만)
docs/DATA_MODEL.md   Firestore 데이터 모델 설명
firestore.rules      Firestore 보안 규칙 초안 (아직 배포하지 않음)
firestore.indexes.json  댓글 조회용 복합 색인
netlify.toml         Netlify 배포 설정
.env.example         환경 변수 예시
```

## 5. Firebase 연동 (구현 완료)

`VITE_DATA_SOURCE=firebase`로 바꾸면 Firestore + Google 로그인으로 동작합니다. (Spark 무료 요금제 범위만 사용)

1. Firebase 콘솔에서 프로젝트를 만들고 **Authentication → Sign-in method → Google**을 켭니다.
2. **Authentication → Settings → Authorized domains**에 배포 주소(예: `jadenjeong.netlify.app`)를 추가합니다.
3. **Firestore Database**를 만들고, **규칙** 탭에 `firestore.rules` 내용을 붙여넣어 게시합니다.
4. **색인**에서 `comments` 복합 색인(`targetType`, `targetId`, `createdAt` 모두 오름차순)을 만듭니다. (`firestore.indexes.json`과 같은 내용. 처음 실행할 때 브라우저 콘솔의 오류 링크를 눌러도 만들어집니다.)
5. Netlify(또는 `.env.local`)에 `VITE_DATA_SOURCE=firebase`와 `VITE_FIREBASE_*` 4개 값을 넣고 다시 배포합니다.
6. 교수 본인이 사이트에서 Google 로그인한 뒤, Firestore의 `users/본인uid` 문서에서 `role`을 `admin`으로 직접 바꿉니다. 이후 동료는 로그인하면 `pending`으로 등록되고, 교수가 `member`로 바꾸면 토론에 참여할 수 있습니다.

논문·프로젝트·프로필은 Firestore에 문서가 없으면 샘플 파일(`seed/`)을 대신 보여 줍니다. Firestore에 데이터를 넣으면 자동으로 그쪽이 우선합니다.

데이터 구조·권한 규칙의 자세한 설명은 [docs/DATA_MODEL.md](docs/DATA_MODEL.md)를 보세요.

## 6. 안전 장치

- 댓글은 **일반 텍스트**로만 표시합니다(HTML은 글자 그대로 보임). `dangerouslySetInnerHTML`은 린트 규칙으로 금지되어 있습니다.
- `.env`, `.env.local`은 `.gitignore`에 포함되어 있어 GitHub에 올라가지 않습니다. API 키는 코드에 적지 않습니다.
- 서버 코드가 없는 순수 정적 사이트입니다.

## 새 논문 자동 확인 (매월 1일)

- `.github/workflows/sync-publications.yml`이 매월 1일(한국 시간 오전 9시) ORCID와 OpenAlex에서 논문을 조회합니다.
- 사이트에 없는 논문이 있으면 GitHub **Issues**에 "새 논문 후보" 이슈가 생기고, 붙여 넣을 코드가 들어 있습니다.
- 사이트 파일은 자동으로 바뀌지 않으므로 Netlify 배포 크레딧을 쓰지 않습니다. 확인 후 `publications.ts`에 직접 붙여 넣으세요.
- 지금 바로 해 보려면 GitHub 저장소의 **Actions → 새 논문 후보 조회 → Run workflow**를 누르세요.
- 내 논문이 아닌 항목은 `scripts/publication-ignore.json`에 제목을 적으면 다시 나오지 않습니다.
- 직접 실행: `node scripts/sync-publications.mjs`
