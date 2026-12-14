import { useAuth } from '../hooks/useAuth'

/** 헤더의 로그인 영역. 데모 로그인일 때는 실제 인증이 아님을 반드시 표시한다. */
export function AuthBar() {
  const { user, signIn, signOut, isDemo } = useAuth()

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {isDemo && (
        <span className="rounded bg-amber-100 px-2 py-1 text-xs font-medium text-amber-900">
          데모 모드 · 실제 인증 아님
        </span>
      )}
      {user ? (
        <>
          <span>{user.displayName}</span>
          <button
            type="button"
            onClick={() => void signOut()}
            className="rounded border border-slate-400 px-3 py-1.5 hover:bg-slate-100"
          >
            로그아웃
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => void signIn()}
          className="rounded bg-blue-900 px-3 py-1.5 font-medium text-white hover:bg-blue-800"
        >
          데모 사용자로 로그인
        </button>
      )}
    </div>
  )
}
