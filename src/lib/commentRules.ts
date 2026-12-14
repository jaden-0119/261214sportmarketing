/**
 * 댓글 본문 규칙. firestore.rules의 검증(1~2000자)과 같은 값을 쓰도록 한곳에 모아 둔다.
 * 화면(입력창 글자 수 표시)과 저장소(최종 검증)가 같은 상수를 공유한다.
 */
export const COMMENT_MIN_LENGTH = 1
export const COMMENT_MAX_LENGTH = 2000

/** 앞뒤 공백을 제거한 본문을 돌려주거나, 규칙 위반이면 한국어 오류를 던진다. */
export function validateCommentBody(body: string): string {
  const trimmed = body.trim()
  if (trimmed.length < COMMENT_MIN_LENGTH) {
    throw new Error('댓글 내용을 입력해 주세요.')
  }
  if (trimmed.length > COMMENT_MAX_LENGTH) {
    throw new Error(`댓글은 ${COMMENT_MAX_LENGTH}자 이하로 작성해 주세요.`)
  }
  return trimmed
}
