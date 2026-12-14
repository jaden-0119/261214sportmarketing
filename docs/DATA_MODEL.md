# Firestore 데이터 모델

이 문서는 **다음 단계(Firebase 연동)** 에서 만들 Firestore 구조를 설명합니다.
현재(이번 단계)는 Firebase를 사용하지 않고, 같은 모양의 데이터를 `src/data/local/`에서 흉내 냅니다.

> 사용 범위: **Spark(무료) 요금제**에서 Firestore와 Google 로그인만 사용합니다.
> Cloud Functions, Cloud Storage(파일 업로드), Extensions, App Hosting은 사용하지 않습니다.
> PDF 등 원문은 파일로 올리지 않고 DOI 또는 외부 URL로만 연결합니다.

## 컬렉션 한눈에 보기

| 경로                   | 설명               | 읽기       | 쓰기                    |
| ---------------------- | ------------------ | ---------- | ----------------------- |
| `profile/main`         | 교수 프로필 (1개)  | 누구나     | admin                   |
| `publications/{pubId}` | 논문               | 누구나     | admin                   |
| `projects/{projectId}` | 연구 프로젝트      | 누구나     | admin                   |
| `comments/{commentId}` | 토론 댓글 (단일)   | 누구나     | member/admin(본인 글만) |
| `users/{uid}`          | 로그인 사용자·권한 | 본인/admin | 본인(제한)/admin        |

## `profile/main`

| 필드          | 타입     | 설명                              |
| ------------- | -------- | --------------------------------- |
| `name`        | string   | 이름                              |
| `title`       | string   | 직위                              |
| `affiliation` | string   | 소속                              |
| `bio`         | string   | 소개                              |
| `interests`   | string[] | 연구 관심 분야                    |
| `email`       | string   | 연락처 이메일                     |
| `links`       | map      | `scholar`, `orcid`, `website` URL |

## `publications/{pubId}`

| 필드                     | 타입      | 설명                                      |
| ------------------------ | --------- | ----------------------------------------- |
| `title`                  | string    | 제목                                      |
| `authors`                | string[]  | 저자 ("성, 이름" 영문 권장)               |
| `year`                   | number    | 연도                                      |
| `venue`                  | string    | 학술지/학술대회/출판사                    |
| `volume`, `issue`        | string    | 권, 호                                    |
| `pages`                  | string    | 페이지                                    |
| `doi`                    | string    | DOI (없으면 빈 문자열)                    |
| `url`                    | string    | 외부 원문 링크                            |
| `abstract`               | string    | 초록                                      |
| `keywords`               | string[]  | 키워드                                    |
| `type`                   | string    | `'journal'` \| `'conference'` \| `'book'` |
| `indexing`               | string[]  | `SSCI`, `SCI`, `SCOPUS`, `KCI` 중 해당 값 |
| `featured`               | boolean   | 강조 여부                                 |
| `createdAt`, `updatedAt` | timestamp | 생성·수정 시각                            |

## `projects/{projectId}`

| 필드                     | 타입      | 설명                         |
| ------------------------ | --------- | ---------------------------- |
| `title`, `summary`       | string    | 제목, 개요                   |
| `status`                 | string    | `'ongoing'` \| `'completed'` |
| `startDate`, `endDate`   | string    | `YYYY-MM` 형식               |
| `funder`                 | string    | 지원 기관                    |
| `members`                | string[]  | 참여자                       |
| `relatedPublicationIds`  | string[]  | 관련 논문 문서 id            |
| `createdAt`, `updatedAt` | timestamp | 생성·수정 시각               |

## `comments/{commentId}` (단일 컬렉션)

논문과 프로젝트 토론을 한 컬렉션에 두고 `targetType` + `targetId`로 구분합니다.
(컬렉션이 하나라 규칙·색인 관리가 단순합니다.)

| 필드             | 타입              | 설명                                                      |
| ---------------- | ----------------- | --------------------------------------------------------- |
| `targetType`     | string            | `'publication'` \| `'project'`                            |
| `targetId`       | string            | 대상 문서 id                                              |
| `parentId`       | string \| null    | 최상위 댓글이면 null, 답글이면 부모 댓글 id (1단계까지만) |
| `body`           | string            | 일반 텍스트 1~2000자 (소프트 삭제 시 빈 문자열)           |
| `authorUid`      | string            | 작성자 uid                                                |
| `authorName`     | string            | 작성 당시 이름                                            |
| `authorPhotoURL` | string \| null    | 작성 당시 프로필 이미지                                   |
| `createdAt`      | timestamp         | 서버 시각 (`serverTimestamp()`)                           |
| `updatedAt`      | timestamp \| null | 수정·삭제 시각                                            |
| `deleted`        | boolean           | true면 "삭제된 댓글입니다"로 표시 (소프트 삭제)           |

### 조회와 복합 색인

화면은 다음 조회를 사용합니다.

```
where targetType == X
where targetId   == Y
orderBy createdAt asc
```

이 조회에는 **복합 색인**이 필요합니다. 처음 실행하면 콘솔 오류에 색인 생성 링크가 나오며, 미리 만들려면 아래 중 하나를 사용하세요.

- Firebase 콘솔 → Firestore → 색인 → 복합 색인 추가
  - 컬렉션 ID: `comments`
  - 필드: `targetType` 오름차순, `targetId` 오름차순, `createdAt` 오름차순
  - 쿼리 범위: 컬렉션
- 또는 저장소의 `firestore.indexes.json` 사용 (같은 내용)

## `users/{uid}`

| 필드          | 타입      | 설명                                   |
| ------------- | --------- | -------------------------------------- |
| `displayName` | string    | 표시 이름                              |
| `email`       | string    | 이메일                                 |
| `photoURL`    | string    | 프로필 이미지                          |
| `role`        | string    | `'pending'` \| `'member'` \| `'admin'` |
| `affiliation` | string    | 소속 (선택)                            |
| `createdAt`   | timestamp | 가입 시각                              |

### 권한 승인 흐름

1. 처음 Google 로그인하면 앱이 `users/{uid}`를 **`role: 'pending'`** 으로 만듭니다.
2. 교수(관리자)가 Firebase 콘솔(또는 이후 만들 관리자 화면)에서 `role`을 **`member`** 로 바꿔 승인합니다.
3. `member`/`admin`만 토론 댓글을 쓸 수 있습니다. (`pending`은 읽기만 가능)
4. **첫 관리자**: 교수 본인이 한 번 로그인한 뒤, 콘솔에서 본인 문서의 `role`을 `admin`으로 직접 수정합니다.

## 보안 규칙

`firestore.rules` 참고. 핵심 요약:

- 프로필·논문·프로젝트: 누구나 읽기 / admin만 쓰기
- 댓글: 읽기 누구나 / 생성은 member·admin 본인 uid, 본문 1~2000자, `createdAt == request.time` / 수정은 작성자만(`body`, `updatedAt`, `deleted`만) / 실제 삭제는 admin만
- users: 본인은 `pending`으로만 생성, `role` 수정 불가 / admin은 role 변경 가능

## 영어 번역 (선택 필드)

`profile/main`, `publications/{id}`, `projects/{id}` 문서에는 선택 필드 `i18n`을 둘 수 있습니다. 영어 화면에서 해당 항목만 덮어쓰며, 없으면 기본(한국어) 값이 그대로 보입니다.

```
i18n: { en: { title: '...', abstract: '...', keywords: ['...'] } }
```

- 논문: `title`, `authors`, `venue`, `abstract`, `keywords`
- 프로젝트: `title`, `summary`, `funder`, `members`
- 프로필: `name`, `title`, `affiliation`, `bio`, `interests`, `lab` 등 (`lab`은 통째로 교체)
